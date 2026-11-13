# TikTok Uploader: Setup Steps

Written 2026-11-09. When you're ready, tell Claude "let's set up the TikTok uploader" and it will pick up from here.

## Part 1: What you do (about 20–30 minutes)

1. **Sign in to the developer site.** Go to **developers.tiktok.com** and log in with the TikTok account the Shorts should post to. Accept the developer terms yourself.

2. **Create an app.** Go to **Manage apps** and choose **Connect an app**, or "Create app". Use **Individual** if it asks about an organization. Then fill in:
   - **App name and icon.** Something like "Layers Explained Uploader", with your channel logo.
   - **Category and description.** For example: "Uploads my own videos from my PC to my TikTok account."
   - **Platform.** Choose **Desktop** if it's offered, otherwise **Web**.
   - **Terms of Service URL and Privacy Policy URL.** TikTok requires both. Leave them blank for now if you can, and Claude will make two simple pages for you to host.

3. **Add two products to the app:**
   - **Login Kit**, which handles the one-time sign-in.
   - **Content Posting API**, which handles the uploads. Leave Direct Post off for now.

4. **Turn on three permissions (scopes):**
   - `user.info.basic`
   - `video.upload`
   - `video.publish`

5. **Add a redirect URL in Login Kit.** This is where TikTok sends you back to after sign-in. Claude will give you the exact address once it knows whether you picked Desktop or Web.

6. **Switch to Sandbox and add yourself as a test user.** Sandbox lets you test with your own account before TikTok reviews the app.

7. **Save the Client Key and Client Secret.** Don't paste them into chat or into any file. Store them as user environment variables by typing these into the Claude Code prompt:
   ```
   ! setx TIKTOK_CLIENT_KEY "paste-key-here"
   ! setx TIKTOK_CLIENT_SECRET "paste-secret-here"
   ```

## Part 2: What Claude does

8. Make the privacy policy and terms pages, if you need them.
9. Build a `tiktok-upload` skill that works like the YouTube one. It reads the MP4 and caption from the project's `short/` folder.
10. Open TikTok's sign-in page once so you can approve the app. After that, uploads run on their own.
11. Test it with the TPU Short. If it works, the video lands in your TikTok **inbox as a draft**, and you add a sound and post it from the app.

## Part 3: Later (optional)

For posts to go up publicly without the app, you submit the app for TikTok's review with a short demo video. Third-party guides put the review at about 2–6 weeks. Until it passes, TikTok only allows posts that are set to private.

## Still to decide

- Is draft mode OK to start with?
- Is it the same TikTok account you want the Shorts posted to?

## Other pending item

The TPU Short (0BZIv3vMJX4) still needs its Related video set to the long TPU video (NbYVvqfk1AE) in YouTube Studio. Ask Claude to "try the related video again".
