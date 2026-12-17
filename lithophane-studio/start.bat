@echo off
cd /d "%~dp0"
start "" http://localhost:4870
node serve.js 4870
