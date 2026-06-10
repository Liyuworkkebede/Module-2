"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.describeCourse = describeCourse;
function describeCourse(status) {
    switch (status.status) {
        case "DRAFT":
            return `Draft course created by ${status.createdBy} on ${status.createdAt}`;
        case "PUBLISHED":
            return `Published on ${status.publishedAt} with syllabus: ${status.syllabus}`;
        case "ACTIVE":
            return `Active with ${status.enrolledCount} students since ${status.startDate}`;
        case "ARCHIVED":
            return `Archived on ${status.archivedAt} with ${status.finalEnrollmentCount} total enrollments`;
        case "CANCELLED":
            return `Cancelled: ${status.reason}`;
        default: {
            const _check = status;
            throw new Error(`Unhandled status: ${JSON.stringify(_check)}`);
        }
    }
}
