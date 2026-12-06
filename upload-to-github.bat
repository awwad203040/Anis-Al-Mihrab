@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ==============================================
echo  جاري الرفع إلى مستودع GitHub الرسمي (أنيس المحراب)
echo ==============================================
git push origin main
git push origin main:master
echo.
echo ✅ تم الرفع والتحديث بنجاح!
pause
