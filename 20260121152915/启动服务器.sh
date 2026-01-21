#!/bin/bash

echo "===================================="
echo "   中药性格测试 - 本地服务器"
echo "===================================="
echo ""
echo "正在启动服务器..."
echo ""

# 检查是否安装Python
if command -v python3 &> /dev/null; then
    echo "✓ 使用 Python 启动服务器"
    echo ""
    echo "服务器地址: http://localhost:8000"
    echo "手机访问请使用电脑IP地址"
    echo ""
    echo "按 Ctrl+C 停止服务器"
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✓ 使用 Python 启动服务器"
    echo ""
    echo "服务器地址: http://localhost:8000"
    echo "手机访问请使用电脑IP地址"
    echo ""
    echo "按 Ctrl+C 停止服务器"
    echo ""
    python -m http.server 8000
# 检查是否安装Node.js
elif command -v node &> /dev/null; then
    echo "✓ 使用 Node.js 启动服务器"
    echo ""
    
    # 检查是否安装http-server
    if ! command -v http-server &> /dev/null; then
        echo "正在安装 http-server..."
        npm install -g http-server
    fi
    
    echo ""
    echo "服务器地址: http://localhost:8000"
    echo "手机访问请使用电脑IP地址"
    echo ""
    echo "按 Ctrl+C 停止服务器"
    echo ""
    http-server -p 8000
else
    echo "✗ 未找到 Python 或 Node.js"
    echo ""
    echo "请安装以下任一工具:"
    echo "  1. Python 3: https://www.python.org/downloads/"
    echo "  2. Node.js: https://nodejs.org/"
    echo ""
    echo "或直接在浏览器中打开 herbal-test.html"
    echo ""
fi
