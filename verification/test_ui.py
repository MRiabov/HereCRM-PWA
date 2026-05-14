from playwright.sync_api import sync_playwright, expect
import time

def test_ui():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        try:
            # 1. Loading State
            print("Navigating to verification page...")
            page.goto("http://localhost:5173/verify")

            # Expect Skeleton with role="status"
            skeletons = page.locator('[role="status"]')
            # Wait for attached
            skeletons.first.wait_for(state="attached", timeout=10000)

            count = skeletons.count()
            print(f"Found {count} skeletons.")
            if count == 0:
                raise Exception("No skeletons found!")

            # Take screenshot of Loading State
            time.sleep(1)
            page.screenshot(path="verification/loading_state.png")
            print("Captured loading state.")

            # 2. Empty State
            print("Switching to Empty State...")
            # Find the button in the sidebar
            page.get_by_role("button", name="Empty State").click()

            # Expect Empty State text
            empty_text = page.get_by_text("No jobs found")
            try:
                empty_text.wait_for(timeout=5000)
            except:
                print("Empty state text not found immediately, maybe transition delay.")

            expect(empty_text).to_be_visible()
            print("Empty state visible.")

            # Take screenshot of Empty State
            time.sleep(1)
            page.screenshot(path="verification/empty_state.png")
            print("Captured empty state.")

            # 3. Data State
            print("Switching to Data State...")
            page.get_by_role("button", name="With Data").click()

            # Expect job card
            job_desc = page.get_by_text("Fix AC Unit")
            try:
                job_desc.wait_for(timeout=5000)
            except:
                 print("Data state text not found immediately.")

            expect(job_desc).to_be_visible()
            print("Data state visible.")

            # Take screenshot of Data State
            time.sleep(1)
            page.screenshot(path="verification/data_state.png")
            print("Captured data state.")

        except Exception as e:
            print(f"Error: {e}")
            page.screenshot(path="verification/error.png")

        browser.close()

if __name__ == "__main__":
    test_ui()
