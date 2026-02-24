import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
    id: text('id').primaryKey(), // UUID
    email: text('email').notNull().unique(),
    passwordHash: text('password_hash').notNull(),
    name: text('name').notNull(),
    role: text('role', { enum: ['admin', 'doctor', 'patient'] }).notNull(),
    createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});

export const patientDetails = sqliteTable('patient_details', {
    userId: text('user_id').primaryKey().references(() => users.id),
    totalFeesPaid: real('total_fees_paid').default(0),
    treatmentStatus: text('treatment_status').default('Active'), // Active, Completed
    medicalHistory: text('medical_history'),
});

export const doctorDetails = sqliteTable('doctor_details', {
    userId: text('user_id').primaryKey().references(() => users.id),
    specialization: text('specialization'),
    schedule: text('schedule'), // JSON string
});

export const appointments = sqliteTable('appointments', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    patientId: text('patient_id').references(() => users.id).notNull(),
    doctorId: text('doctor_id').references(() => users.id).notNull(),
    time: text('time').notNull(),
    status: text('status').default('scheduled'), // scheduled, completed, cancelled
});
