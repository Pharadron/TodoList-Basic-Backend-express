-- -- สร้างฐานข้อมูล (ต้องรันใน postgres shell ก่อนเชื่อมเข้า DB)
-- CREATE DATABASE todos_db;

-- -- เชื่อมต่อเข้าฐานข้อมูลที่สร้างไว้ (ใน psql ใช้คำสั่งนี้)
-- \c todos_db;

-- -- สร้างตาราง todos
-- CREATE TABLE IF NOT EXISTS todos (
--   id SERIAL PRIMARY KEY,
--   title VARCHAR(255) NOT NULL,
--   completed BOOLEAN NOT NULL DEFAULT FALSE,
--   created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
-- );
