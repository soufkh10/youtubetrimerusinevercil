import { expect, test } from "@playwright/test";

test("user uploads a file and sees queued status", async ({ page }) => {
  await page.route("**/api/jobs", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        jobs: [
          {
            id: "job_test_123",
            status: "QUEUED",
            outputUrl: null,
            errorMessage: null,
            title: "sample.mp4",
            outputFormat: "MP4",
          },
        ],
      }),
    });
  });

  await page.goto("/app");
  await page.getByText("Upload video").click();
  await page.setInputFiles("#video-upload", {
    name: "sample.mp4",
    mimeType: "video/mp4",
    buffer: Buffer.from("sample-video"),
  });
  await page.getByLabel("Start time").fill("00:00:01.000");
  await page.getByLabel("End time").fill("00:00:10.000");
  await page.getByLabel("I confirm I own this content or have permission to create this clip.").click();
  await page.getByRole("button", { name: "Export clip" }).click();

  await expect(page.getByText("queued")).toBeVisible();
});
