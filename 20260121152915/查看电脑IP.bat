@echo off
chcp 65001 >nul
echo ====================================
echo       查看电脑IP地址
echo ====================================
echo.
echo 你的IP地址信息:
echo.
ipconfig | findstr "IPv4"
echo.
echo ====================================
echo.
echo 手机访问地址示例:
echo   http://192.168.x.x:8000/herbal-test.html
echo.
echo 请将 192.168.x.x 替换为上面显示的IPv4地址
echo.
pause
