from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import func, and_
from database import get_db
from models import Member, Payment, CheckIn, ClassBooking, FitnessClass
from auth import get_current_active_user
from datetime import datetime, timedelta
from typing import Dict, Any
import csv
from io import StringIO
import base64

router = APIRouter()

@router.get("/membership-growth")
async def get_membership_growth(
    start_date: str = None,
    end_date: str = None,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_active_user)
):
    if current_user.role not in ["admin", "manager"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )
    
    # Default to last 12 months if no dates provided
    if not end_date:
        end_date = datetime.now()
    else:
        end_date = datetime.fromisoformat(end_date)
    
    if not start_date:
        start_date = end_date - timedelta(days=365)
    else:
        start_date = datetime.fromisoformat(start_date)
    
    # Get monthly membership counts
    monthly_data = db.query(
        func.date_trunc('month', Member.created_at).label('month'),
        func.count(Member.id).label('new_members')
    ).filter(
        and_(
            Member.created_at >= start_date,
            Member.created_at <= end_date
        )
    ).group_by(func.date_trunc('month', Member.created_at)).all()
    
    return {
        "period": f"{start_date.strftime('%Y-%m-%d')} to {end_date.strftime('%Y-%m-%d')}",
        "monthly_growth": [
            {
                "month": row.month.strftime('%Y-%m'),
                "new_members": row.new_members
            }
            for row in monthly_data
        ]
    }

@router.get("/revenue")
async def get_revenue_report(
    start_date: str = None,
    end_date: str = None,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_active_user)
):
    if current_user.role not in ["admin", "manager"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )
    
    # Default to last 30 days if no dates provided
    if not end_date:
        end_date = datetime.now()
    else:
        end_date = datetime.fromisoformat(end_date)
    
    if not start_date:
        start_date = end_date - timedelta(days=30)
    else:
        start_date = datetime.fromisoformat(start_date)
    
    # Get revenue data
    revenue_data = db.query(
        func.date_trunc('day', Payment.paid_at).label('date'),
        func.sum(Payment.amount).label('daily_revenue'),
        func.count(Payment.id).label('transaction_count')
    ).filter(
        and_(
            Payment.status == 'completed',
            Payment.paid_at >= start_date,
            Payment.paid_at <= end_date
        )
    ).group_by(func.date_trunc('day', Payment.paid_at)).all()
    
    total_revenue = sum(row.daily_revenue for row in revenue_data)
    
    return {
        "period": f"{start_date.strftime('%Y-%m-%d')} to {end_date.strftime('%Y-%m-%d')}",
        "total_revenue": total_revenue,
        "daily_revenue": [
            {
                "date": row.date.strftime('%Y-%m-%d'),
                "revenue": float(row.daily_revenue),
                "transactions": row.transaction_count
            }
            for row in revenue_data
        ]
    }

@router.get("/attendance")
async def get_attendance_report(
    start_date: str = None,
    end_date: str = None,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_active_user)
):
    if current_user.role not in ["admin", "manager"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )
    
    # Default to last 30 days if no dates provided
    if not end_date:
        end_date = datetime.now()
    else:
        end_date = datetime.fromisoformat(end_date)
    
    if not start_date:
        start_date = end_date - timedelta(days=30)
    else:
        start_date = datetime.fromisoformat(start_date)
    
    # Get gym check-ins
    gym_attendance = db.query(
        func.date_trunc('day', CheckIn.check_in_time).label('date'),
        func.count(CheckIn.id).label('daily_check_ins')
    ).filter(
        and_(
            CheckIn.check_in_time >= start_date,
            CheckIn.check_in_time <= end_date
        )
    ).group_by(func.date_trunc('day', CheckIn.check_in_time)).all()
    
    # Get class attendance
    class_attendance = db.query(
        func.date_trunc('day', ClassBooking.booking_date).label('date'),
        func.count(ClassBooking.id).label('daily_class_bookings')
    ).filter(
        and_(
            ClassBooking.booking_date >= start_date,
            ClassBooking.booking_date <= end_date,
            ClassBooking.is_cancelled == False
        )
    ).group_by(func.date_trunc('day', ClassBooking.booking_date)).all()
    
    return {
        "period": f"{start_date.strftime('%Y-%m-%d')} to {end_date.strftime('%Y-%m-%d')}",
        "gym_attendance": [
            {
                "date": row.date.strftime('%Y-%m-%d'),
                "check_ins": row.daily_check_ins
            }
            for row in gym_attendance
        ],
        "class_attendance": [
            {
                "date": row.date.strftime('%Y-%m-%d'),
                "bookings": row.daily_class_bookings
            }
            for row in class_attendance
        ]
    }

@router.get("/peak-hours")
async def get_peak_hours(
    start_date: str = None,
    end_date: str = None,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_active_user)
):
    if current_user.role not in ["admin", "manager"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )
    
    # Default to last 30 days if no dates provided
    if not end_date:
        end_date = datetime.now()
    else:
        end_date = datetime.fromisoformat(end_date)
    
    if not start_date:
        start_date = end_date - timedelta(days=30)
    else:
        start_date = datetime.fromisoformat(start_date)
    
    # Get hourly check-in patterns
    hourly_data = db.query(
        func.extract('hour', CheckIn.check_in_time).label('hour'),
        func.count(CheckIn.id).label('check_ins')
    ).filter(
        and_(
            CheckIn.check_in_time >= start_date,
            CheckIn.check_in_time <= end_date
        )
    ).group_by(func.extract('hour', CheckIn.check_in_time)).all()
    
    return {
        "period": f"{start_date.strftime('%Y-%m-%d')} to {end_date.strftime('%Y-%m-%d')}",
        "hourly_attendance": [
            {
                "hour": int(row.hour),
                "check_ins": row.check_ins
            }
            for row in hourly_data
        ]
    }

@router.get("/export/csv")
async def export_csv_report(
    report_type: str,
    start_date: str = None,
    end_date: str = None,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_active_user)
):
    if current_user.role not in ["admin", "manager"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )
    
    # Default to last 30 days if no dates provided
    if not end_date:
        end_date = datetime.now()
    else:
        end_date = datetime.fromisoformat(end_date)
    
    if not start_date:
        start_date = end_date - timedelta(days=30)
    else:
        start_date = datetime.fromisoformat(start_date)
    
    if report_type == "members":
        data = db.query(Member).filter(
            and_(
                Member.created_at >= start_date,
                Member.created_at <= end_date
            )
        ).all()
        
        # Convert to CSV using standard library
        output = StringIO()
        writer = csv.writer(output)
        writer.writerow(["id", "name", "email", "membership_type", "start_date", "end_date", "created_at"])
        
        for member in data:
            writer.writerow([
                member.id,
                f"{member.user.first_name} {member.user.last_name}",
                member.user.email,
                member.membership_type,
                member.membership_start,
                member.membership_end,
                member.created_at
            ])
    
    elif report_type == "payments":
        data = db.query(Payment).filter(
            and_(
                Payment.created_at >= start_date,
                Payment.created_at <= end_date
            )
        ).all()
        
        # Convert to CSV using standard library
        output = StringIO()
        writer = csv.writer(output)
        writer.writerow(["id", "member_id", "amount", "status", "payment_method", "created_at", "paid_at"])
        
        for payment in data:
            writer.writerow([
                payment.id,
                payment.member_id,
                payment.amount,
                payment.status,
                payment.payment_method,
                payment.created_at,
                payment.paid_at
            ])
    
    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid report type. Use 'members' or 'payments'"
        )
    
    # Encode as base64 for transmission
    csv_data = base64.b64encode(output.getvalue().encode()).decode()
    
    return {
        "filename": f"{report_type}_report_{start_date.strftime('%Y%m%d')}_{end_date.strftime('%Y%m%d')}.csv",
        "data": csv_data
    }
