#!/bin/bash
# 一键打包发布：生产打包 -> 提交源码 -> 推送远程仓库
# 用法：在项目根目录执行 bash deploy.sh
# 前置：已通过 git remote add origin <远程仓库地址> 关联远程仓库
set -e

echo "=== 1. 生产打包 ==="
npm run build

echo "=== 2. 提交本地改动 ==="
git add .
git commit -m "deploy: 打包发布" || echo "没有需要提交的改动"

echo "=== 3. 推送到远程仓库 ==="
git push origin master

echo "=== 发布完成 ==="
