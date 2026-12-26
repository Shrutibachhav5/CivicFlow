
package com.civicflow.service;

import com.civicflow.entity.Notification;
import com.civicflow.entity.User;
import com.civicflow.repository.NotificationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final EmailNotificationService emailNotificationService;

    public NotificationService(
            NotificationRepository notificationRepository,
            EmailNotificationService emailNotificationService) {
        this.notificationRepository = notificationRepository;
        this.emailNotificationService = emailNotificationService;
    }

    // Keeps existing notification calls working.
    @Transactional
    public void createNotification(
            User user,
            String type,
            Long complaintId,
            String departmentName,
            String complaintStatus) {

        createNotification(
                user, type, complaintId, departmentName,
                complaintStatus, null, null, null, null);
    }

    // Extended notification method for detailed resolution emails.
    @Transactional
    public void createNotification(
            User user,
            String type,
            Long complaintId,
            String departmentName,
            String complaintStatus,
            String complaintTitle,
            String officerName,
            String resolutionRemarks,
            LocalDateTime resolvedAt) {

        Notification notification = new Notification();
        notification.setUser(user);
        notification.setType(type);
        notification.setComplaintId(complaintId);
        notification.setDepartmentName(departmentName);
        notification.setComplaintStatus(complaintStatus);
        notification.setRead(false);

        notificationRepository.save(notification);

        // Email failures do not interrupt the complaint workflow.
        emailNotificationService.sendNotificationEmail(
                user,
                type,
                complaintId,
                departmentName,
                complaintStatus,
                complaintTitle,
                officerName,
                resolutionRemarks,
                resolvedAt);
    }

    @Transactional(readOnly = true)
    public List<Notification> getNotifications(Long userId) {
        return notificationRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    @Transactional(readOnly = true)
    public long getUnreadCount(Long userId) {
        return notificationRepository.countByUserIdAndReadFalse(userId);
    }

    @Transactional
    public boolean markAsRead(Long notificationId, Long userId) {
        return notificationRepository
                .findByIdAndUserId(notificationId, userId)
                .map(notification -> {
                    notification.setRead(true);
                    notificationRepository.save(notification);
                    return true;
                })
                .orElse(false);
    }

    @Transactional
    public int markAllAsRead(Long userId) {
        List<Notification> notifications =
                notificationRepository.findByUserIdOrderByCreatedAtDesc(userId);

        int updated = 0;

        for (Notification notification : notifications) {
            if (!notification.isRead()) {
                notification.setRead(true);
                updated++;
            }
        }

        return updated;
    }
}
