# Relay AI — Final Submission Checklist

Updated: November 27, 2026

## Official deadline

The official Devpost schedule lists the submission deadline as **November 30, 2026 at 2:00 PM Pacific Time**. For UTC+03, this is approximately **December 1, 2026 at 1:00 AM**.

Official sources:

- https://firebasehybridaihackathon.devpost.com/
- https://firebasehybridaihackathon.devpost.com/rules
- https://firebasehybridaihackathon.devpost.com/details/dates

## Required submission items

- A working GenAI project using Firebase AI Logic hybrid inference.
- At least one supported platform selected. Relay should select **Web (Chrome)**.
- Firebase App Check configured. Debug tokens are accepted by the contest rules.
- A public GitHub or GitLab repository containing all source code, assets, and setup instructions.
- Firebase AI Logic visibly imported and actually called at runtime in the repository code.
- An open-source license file, visible on the repository page. Apache-2.0 is recommended, but another open-source license is acceptable.
- An English project description covering the value proposition, the problem, the main features, and exactly how Firebase AI Logic is used.
- A public YouTube demonstration video, in English or with English subtitles, no longer than three minutes, showing the project functioning on its target platform.
- A publicly accessible project URL is strongly encouraged for testing and judging.
- The project must be free to access during the judging period.
- No production API keys, live cloud secrets, confidential data, or personally identifiable information may be included in the repository, submission form, or testing instructions.

## Relay AI status

### Already prepared

- English-first Web interface.
- Guided document sample and working result views.
- Overview, Next moves, and Evidence tabs.
- Firebase AI Logic integration code with local-first/cloud fallback routing.
- App Check integration hooks.
- README with setup and product explanation.
- English demo video under three minutes.

### Must still be completed

1. Create or select the real Firebase project and add the five public web configuration values to the deployment environment.
2. Enable Firebase AI Logic and configure App Check/reCAPTCHA Enterprise or an accepted debug token for testing.
3. Test a short document in Chrome with Gemini Nano available and verify the app shows the real on-device route.
4. Test a longer or complex document and verify the cloud fallback route.
5. Deploy the app publicly and confirm a judge can open and use it without a private login.
6. Add an open-source `LICENSE` file to the repository.
7. Create a public GitHub or GitLab repository, push the complete source, README, license, and required assets, and confirm no secrets are committed.
8. Record a short replacement screen capture if the final live Firebase route differs from the current Demo Mode video. The current video is transparent about Demo Mode and should not be presented as proof of live Firebase inference.
9. Upload the final video publicly to YouTube and paste the URL into the Devpost form.
10. Complete and submit the Devpost project page in English, select Web (Chrome), add the repository URL, hosted app URL, YouTube URL, description, and testing instructions.

## Recommended submission order

1. Firebase configuration and live inference test.
2. Public deployment.
3. Public repository and license.
4. Final live-inference video, if needed.
5. YouTube upload.
6. Devpost project form and final submission.

## Official rules note

The official rules also require the project to function consistently as shown, remain free and accessible for judging, be original or substantially updated during the hackathon, and comply with any third-party licenses.
