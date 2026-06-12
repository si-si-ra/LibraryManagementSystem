#!/bin/bash
echo "🚀 Starting Library Management System Backend..."
echo ""

# Check if venv exists
if [ ! -d "venv" ]; then
    echo "📦 Creating virtual environment..."
    python -m venv venv
fi

echo "📦 Activating venv & installing dependencies..."
source venv/bin/activate
pip install -r requirements.txt -q

echo "🗄️  Running migrations..."
python manage.py migrate

echo ""
echo "✅ Credentials:"
echo "   Admin: admin / admin123"
echo "   User:  john / john123"
echo ""
echo "🌐 Starting server at http://127.0.0.1:8000"
python manage.py runserver
