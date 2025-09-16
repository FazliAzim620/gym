from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime
from enum import Enum

class UserRole(str, Enum):
    ADMIN = "admin"
    MANAGER = "manager"
    STAFF = "staff"
    MEMBER = "member"

class MembershipType(str, Enum):
    BASIC = "basic"
    PREMIUM = "premium"
    STUDENT = "student"
    VIP = "vip"

class PaymentStatus(str, Enum):
    PENDING = "pending"
    COMPLETED = "completed"
    FAILED = "failed"
    REFUNDED = "refunded"

class ClassStatus(str, Enum):
    SCHEDULED = "scheduled"
    CANCELLED = "cancelled"
    COMPLETED = "completed"

# User schemas
class UserBase(BaseModel):
    email: EmailStr
    first_name: str
    last_name: str
    phone: Optional[str] = None
    role: UserRole = UserRole.MEMBER

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    phone: Optional[str] = None

class UserResponse(UserBase):
    id: int
    is_active: bool
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# Member schemas
class MemberBase(BaseModel):
    membership_type: MembershipType
    membership_start: datetime
    membership_end: datetime
    emergency_contact_name: Optional[str] = None
    emergency_contact_phone: Optional[str] = None
    photo_url: Optional[str] = None

class MemberCreate(MemberBase):
    user_id: int

class MemberUpdate(BaseModel):
    membership_type: Optional[MembershipType] = None
    emergency_contact_name: Optional[str] = None
    emergency_contact_phone: Optional[str] = None
    photo_url: Optional[str] = None
    is_frozen: Optional[bool] = None
    freeze_start: Optional[datetime] = None
    freeze_end: Optional[datetime] = None

class MemberResponse(MemberBase):
    id: int
    user_id: int
    is_frozen: bool
    freeze_start: Optional[datetime] = None
    freeze_end: Optional[datetime] = None
    created_at: datetime
    updated_at: Optional[datetime] = None
    user: UserResponse

    class Config:
        from_attributes = True

# Membership Plan schemas
class MembershipPlanBase(BaseModel):
    name: str
    type: MembershipType
    price: float
    duration_days: int
    description: Optional[str] = None
    features: Optional[str] = None

class MembershipPlanCreate(MembershipPlanBase):
    pass

class MembershipPlanUpdate(BaseModel):
    name: Optional[str] = None
    price: Optional[float] = None
    duration_days: Optional[int] = None
    description: Optional[str] = None
    features: Optional[str] = None
    is_active: Optional[bool] = None

class MembershipPlanResponse(MembershipPlanBase):
    id: int
    is_active: bool
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# Payment schemas
class PaymentBase(BaseModel):
    amount: float
    currency: str = "USD"
    description: Optional[str] = None
    is_recurring: bool = False
    due_date: Optional[datetime] = None

class PaymentCreate(PaymentBase):
    member_id: int
    payment_method: str

class PaymentUpdate(BaseModel):
    status: Optional[PaymentStatus] = None
    paid_at: Optional[datetime] = None

class PaymentResponse(PaymentBase):
    id: int
    member_id: int
    status: PaymentStatus
    payment_method: Optional[str] = None
    stripe_payment_intent_id: Optional[str] = None
    due_date: Optional[datetime] = None
    paid_at: Optional[datetime] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# Class schemas
class FitnessClassBase(BaseModel):
    name: str
    description: Optional[str] = None
    max_capacity: int
    duration_minutes: int = 60
    price: float = 0.0

class FitnessClassCreate(FitnessClassBase):
    trainer_id: int

class FitnessClassUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    max_capacity: Optional[int] = None
    duration_minutes: Optional[int] = None
    price: Optional[float] = None
    is_active: Optional[bool] = None

class FitnessClassResponse(FitnessClassBase):
    id: int
    trainer_id: int
    is_active: bool
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# Class Schedule schemas
class ClassScheduleBase(BaseModel):
    start_time: datetime
    end_time: datetime

class ClassScheduleCreate(ClassScheduleBase):
    fitness_class_id: int

class ClassScheduleUpdate(BaseModel):
    start_time: Optional[datetime] = None
    end_time: Optional[datetime] = None
    status: Optional[ClassStatus] = None

class ClassScheduleResponse(ClassScheduleBase):
    id: int
    fitness_class_id: int
    status: ClassStatus
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# Class Booking schemas
class ClassBookingBase(BaseModel):
    member_id: int
    fitness_class_id: int
    schedule_id: int

class ClassBookingCreate(ClassBookingBase):
    pass

class ClassBookingResponse(ClassBookingBase):
    id: int
    booking_date: datetime
    is_cancelled: bool
    cancelled_at: Optional[datetime] = None
    created_at: datetime

    class Config:
        from_attributes = True

# Check-in schemas
class CheckInBase(BaseModel):
    member_id: int

class CheckInCreate(CheckInBase):
    pass

class CheckInResponse(CheckInBase):
    id: int
    check_in_time: datetime
    check_out_time: Optional[datetime] = None
    created_at: datetime

    class Config:
        from_attributes = True

# Authentication schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

# Staff schemas
class StaffBase(BaseModel):
    employee_id: str
    hire_date: datetime
    salary: Optional[float] = None
    commission_rate: float = 0.0

class StaffCreate(StaffBase):
    user_id: int

class StaffUpdate(BaseModel):
    salary: Optional[float] = None
    commission_rate: Optional[float] = None
    is_active: Optional[bool] = None

class StaffResponse(StaffBase):
    id: int
    user_id: int
    is_active: bool
    created_at: datetime
    updated_at: Optional[datetime] = None
    user: UserResponse

    class Config:
        from_attributes = True
