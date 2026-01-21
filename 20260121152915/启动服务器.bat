@echo off
chcp 65001 >nul
echo ====================================
echo    中药性格测试 - 本地服务器
echo ====================================
echo.
echo 正在启动服务器...
echo.

:: 检查是否安装Python
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ 使用 Python 启动服务器
    echo.
    echo 服务器地址: http://localhost:8000
    echo 手机访问请使用电脑IP地址
    echo.
    echo 按 Ctrl+C 停止服务器
    echo.
    python -m http.server 8000
) else (
    :: 检查是否安装Node.js
    node --version >nul 2>&1
    if %errorlevel% == 0 (
        echo ✓ 使用 Node.js 启动服务器
        echo.
        echo 正在安装 http-server...
        call npm install -g http-server
        echo.
        echo 服务器地址: http://localhost:8000
        echo 手机访问请使用电脑IP地址
        echo.
        echo 按 Ctrl+C 停止服务器
        echo.
        http-server -p 8000
    ) else (
        echo ✗ 未找到 Python 或 Node.js
        echo.
        echo 请安装以下任一工具:
        echo   1. Python 3: https://www.python.org/downloads/
        echo   2. Node.js: https://nodejs.org/
        echo.
        echo 或直接双击 herbal-test.html 在浏览器中打开
        echo.
        pause
    )
)
