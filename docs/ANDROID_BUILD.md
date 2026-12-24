# Android APK build

The GitHub Actions workflow `.github/workflows/android-debug.yml` builds a debug APK.

1. Open the repository's Actions tab.
2. Select **Build Android APK**.
3. Tap **Run workflow** on the main branch.
4. Wait for the run to complete.
5. Open the run and download the **Mining-Management-debug-apk** artifact.
6. Extract the ZIP and install `app-debug.apk` on Android.

This is a debug build of the current frontend. It is not a signed Play Store release. Do not use it for real mining records until secure server-side PIN verification, authenticated Supabase data access, role/mine RLS testing, and multi-device synchronization are implemented and verified.
