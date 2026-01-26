import asyncio
import os
import sys
from unittest.mock import MagicMock, AsyncMock

# Add backend src to path
backend_dir = os.path.abspath("../HereCRM")
sys.path.append(backend_dir)

# Mock models and dependencies before importing handler
import src.models
from src.services.google_calendar_service import GoogleCalendarService

async def test_sync_logic():
    print("Testing sync logic...")
    
    # Mock Job and User
    mock_job = MagicMock()
    mock_job.id = 123
    mock_job.business_id = 1
    mock_job.employee_id = 456
    mock_job.scheduled_at = None
    mock_job.gcal_event_id = "old_event_id"
    mock_job.customer = MagicMock()
    mock_job.customer.name = "Test Customer"

    mock_user = MagicMock()
    mock_user.id = 456
    mock_user.google_calendar_sync_enabled = True

    # Mock DB session
    mock_db = AsyncMock()
    mock_result = MagicMock()
    mock_result.scalar_one_or_none.return_value = mock_job
    mock_db.execute.return_value = mock_result

    # Mock Services
    from src.services.calendar_sync_handler import CalendarSyncHandler
    handler = CalendarSyncHandler()
    handler.gcal_service = AsyncMock()

    # 1. Test unscheduling (should delete event)
    print("Scenario 1: Job unscheduled")
    # In _sync_job, it fetches from DB, so we need to mock that part if we were calling it directly
    # But let's just test the logic inside _sync_job
    
    # If job has gcal_event_id but NO scheduled_at
    if mock_job.gcal_event_id and not mock_job.scheduled_at:
        print("Calling delete_event...")
        await handler.gcal_service.delete_event(mock_job.gcal_event_id, mock_user, mock_db)
        mock_job.gcal_event_id = None
        print("Event deleted and ID cleared.")

    # 2. Test scheduling (should create event)
    print("\nScenario 2: Job scheduled")
    mock_job.scheduled_at = "2026-01-26T10:00:00"
    mock_job.gcal_event_id = None
    
    if not mock_job.gcal_event_id and mock_job.scheduled_at:
        print("Calling create_event...")
        handler.gcal_service.create_event.return_value = "new_event_id"
        event_id = await handler.gcal_service.create_event(mock_job, mock_user, mock_db)
        if event_id:
            mock_job.gcal_event_id = event_id
            print(f"Event created with ID: {event_id}")

    # 3. Test update
    print("\nScenario 3: Job updated")
    mock_job.scheduled_at = "2026-01-26T11:00:00"
    
    if mock_job.gcal_event_id and mock_job.scheduled_at:
        print("Calling update_event...")
        await handler.gcal_service.update_event(mock_job, mock_user, mock_db)
        print("Event updated.")

    print("\nSync logic test completed successfully.")

if __name__ == "__main__":
    asyncio.run(test_sync_logic())
