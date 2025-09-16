from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from database import get_db
from models import FitnessClass, ClassSchedule, ClassBooking, Member, User, Staff
from schemas import (
    FitnessClassResponse, FitnessClassCreate, FitnessClassUpdate,
    ClassScheduleResponse, ClassScheduleCreate, ClassScheduleUpdate,
    ClassBookingResponse, ClassBookingCreate
)
from auth import get_current_active_user
from datetime import datetime

router = APIRouter()

# Fitness Classes
@router.get("/", response_model=List[FitnessClassResponse])
async def get_fitness_classes(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    classes = db.query(FitnessClass).filter(FitnessClass.is_active == True).offset(skip).limit(limit).all()
    return classes

@router.get("/{class_id}", response_model=FitnessClassResponse)
async def get_fitness_class(
    class_id: int,
    db: Session = Depends(get_db)
):
    fitness_class = db.query(FitnessClass).filter(FitnessClass.id == class_id).first()
    if not fitness_class:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Fitness class not found"
        )
    return fitness_class

@router.post("/", response_model=FitnessClassResponse)
async def create_fitness_class(
    class_data: FitnessClassCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    if current_user.role not in ["admin", "manager"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )
    
    # Check if trainer exists
    trainer = db.query(Staff).filter(Staff.id == class_data.trainer_id).first()
    if not trainer:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Trainer not found"
        )
    
    db_class = FitnessClass(**class_data.dict())
    db.add(db_class)
    db.commit()
    db.refresh(db_class)
    
    return db_class

@router.put("/{class_id}", response_model=FitnessClassResponse)
async def update_fitness_class(
    class_id: int,
    class_data: FitnessClassUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    if current_user.role not in ["admin", "manager"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )
    
    fitness_class = db.query(FitnessClass).filter(FitnessClass.id == class_id).first()
    if not fitness_class:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Fitness class not found"
        )
    
    update_data = class_data.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(fitness_class, field, value)
    
    db.commit()
    db.refresh(fitness_class)
    
    return fitness_class

# Class Schedules
@router.get("/schedules/", response_model=List[ClassScheduleResponse])
async def get_class_schedules(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    schedules = db.query(ClassSchedule).offset(skip).limit(limit).all()
    return schedules

@router.post("/schedules/", response_model=ClassScheduleResponse)
async def create_class_schedule(
    schedule_data: ClassScheduleCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    if current_user.role not in ["admin", "manager", "staff"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )
    
    # Check if fitness class exists
    fitness_class = db.query(FitnessClass).filter(FitnessClass.id == schedule_data.fitness_class_id).first()
    if not fitness_class:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Fitness class not found"
        )
    
    db_schedule = ClassSchedule(**schedule_data.dict())
    db.add(db_schedule)
    db.commit()
    db.refresh(db_schedule)
    
    return db_schedule

# Class Bookings
@router.get("/bookings/", response_model=List[ClassBookingResponse])
async def get_class_bookings(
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
    
    bookings = db.query(ClassBooking).offset(skip).limit(limit).all()
    return bookings

@router.post("/bookings/", response_model=ClassBookingResponse)
async def create_class_booking(
    booking_data: ClassBookingCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    # Check if member exists
    member = db.query(Member).filter(Member.id == booking_data.member_id).first()
    if not member:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Member not found"
        )
    
    # Members can only book for themselves, staff can book for any member
    if current_user.role == "member" and member.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )
    
    # Check if class exists
    fitness_class = db.query(FitnessClass).filter(FitnessClass.id == booking_data.fitness_class_id).first()
    if not fitness_class:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Fitness class not found"
        )
    
    # Check if schedule exists
    schedule = db.query(ClassSchedule).filter(ClassSchedule.id == booking_data.schedule_id).first()
    if not schedule:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Class schedule not found"
        )
    
    # Check if class is at capacity
    current_bookings = db.query(ClassBooking).filter(
        ClassBooking.schedule_id == booking_data.schedule_id,
        ClassBooking.is_cancelled == False
    ).count()
    
    if current_bookings >= fitness_class.max_capacity:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Class is at capacity"
        )
    
    # Check if member already booked this class
    existing_booking = db.query(ClassBooking).filter(
        ClassBooking.member_id == booking_data.member_id,
        ClassBooking.schedule_id == booking_data.schedule_id,
        ClassBooking.is_cancelled == False
    ).first()
    
    if existing_booking:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Member already booked this class"
        )
    
    db_booking = ClassBooking(**booking_data.dict())
    db.add(db_booking)
    db.commit()
    db.refresh(db_booking)
    
    return db_booking

@router.put("/bookings/{booking_id}/cancel")
async def cancel_class_booking(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    booking = db.query(ClassBooking).filter(ClassBooking.id == booking_id).first()
    if not booking:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Booking not found"
        )
    
    # Members can only cancel their own bookings, staff can cancel any
    if current_user.role == "member" and booking.member.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )
    
    booking.is_cancelled = True
    booking.cancelled_at = datetime.utcnow()
    db.commit()
    
    return {"message": "Booking cancelled successfully"}
