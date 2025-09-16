from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from database import get_db
from models import Payment, Member, User
from schemas import PaymentResponse, PaymentCreate, PaymentUpdate
from auth import get_current_active_user
import stripe
import os

stripe.api_key = os.getenv("STRIPE_SECRET_KEY")

router = APIRouter()

@router.get("/", response_model=List[PaymentResponse])
async def get_payments(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    if current_user.role not in ["admin", "manager", "staff"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )
    
    payments = db.query(Payment).offset(skip).limit(limit).all()
    return payments

@router.get("/member/{member_id}", response_model=List[PaymentResponse])
async def get_member_payments(
    member_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    # Check if member exists
    member = db.query(Member).filter(Member.id == member_id).first()
    if not member:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Member not found"
        )
    
    # Members can only view their own payments, staff can view any
    if current_user.role == "member" and member.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )
    
    payments = db.query(Payment).filter(Payment.member_id == member_id).all()
    return payments

@router.post("/", response_model=PaymentResponse)
async def create_payment(
    payment_data: PaymentCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    if current_user.role not in ["admin", "manager", "staff"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )
    
    # Check if member exists
    member = db.query(Member).filter(Member.id == payment_data.member_id).first()
    if not member:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Member not found"
        )
    
    db_payment = Payment(**payment_data.dict())
    db.add(db_payment)
    db.commit()
    db.refresh(db_payment)
    
    return db_payment

@router.post("/stripe/create-payment-intent")
async def create_stripe_payment_intent(
    amount: int,  # Amount in cents
    currency: str = "usd",
    member_id: int = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    try:
        intent = stripe.PaymentIntent.create(
            amount=amount,
            currency=currency,
            metadata={"member_id": member_id} if member_id else {}
        )
        return {"client_secret": intent.client_secret}
    except stripe.error.StripeError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )

@router.post("/stripe/webhook")
async def stripe_webhook(request: dict, db: Session = Depends(get_db)):
    # In production, verify the webhook signature
    event = request
    
    if event["type"] == "payment_intent.succeeded":
        payment_intent = event["data"]["object"]
        member_id = payment_intent.get("metadata", {}).get("member_id")
        
        if member_id:
            # Update payment status in database
            payment = db.query(Payment).filter(
                Payment.stripe_payment_intent_id == payment_intent["id"]
            ).first()
            
            if payment:
                payment.status = "completed"
                payment.paid_at = datetime.utcnow()
                db.commit()
    
    return {"status": "success"}
