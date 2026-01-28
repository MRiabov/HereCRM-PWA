import asyncio
import os
import sys

# Add backend src to path
backend_dir = os.path.abspath("../HereCRM")
sys.path.append(backend_dir)

from src.database import AsyncSessionLocal
from src.models import Job, Customer
from sqlalchemy import select
from src.models import JobStatus

async def test():
    async with AsyncSessionLocal() as session:
        # Get first business and customer
        result = await session.execute(select(Customer).limit(1))
        customer = result.scalar_one_or_none()
        if not customer:
            print("No customer found to link job")
            return

        print(f"Creating job for customer {customer.id} in business {customer.business_id}")
        job = Job(
            business_id=customer.business_id,
            customer_id=customer.id,
            description="Test Job",
            status=JobStatus.PENDING
        )
        session.add(job)
        try:
            await session.commit()
            print("Successfully committed job!")
            await session.delete(job)
            await session.commit()
            print("Successfully cleaned up test job.")
        except Exception as e:
            print(f"Error committing job: {e}")
            await session.rollback()

if __name__ == "__main__":
    asyncio.run(test())
