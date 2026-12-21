
package com.cleantrack.service;

import com.cleantrack.dto.NotificationResponse;
import com.cleantrack.entity.*;
import com.cleantrack.repository.*;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class NotificationService {

    private final NotificationRepository notifications;
    private final UserRepository users;

    public NotificationService(
            NotificationRepository notifications,
            UserRepository users) {
        this.notifications = notifications;
        this.users = users;
    }

    public void send(
            User recipient,
            String title,
            String message,
            String type,
            Long complaintId) {

        Notification notification = new Notification(
                recipient, title, message, type, complaintId);

        notifications.save(notification);
    }

    public void notifyAdmins(
            String title,
            String message,
            String type,
            Long complaintId) {

        List<User> admins =
                users.findByRoleOrderByIdAsc(Role.ADMIN);

        for (User admin : admins) {
            send(admin, title, message, type, complaintId);
        }
    }

    @Transactional(readOnly = true)
    public List<NotificationResponse> getMyNotifications(User user) {
        return notifications
                .findByRecipientOrderByCreatedAtDesc(user)
                .stream()
                .map(NotificationResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public long getUnreadCount(User user) {
        return notifications.countByRecipientAndReadFalse(user);
    }

    public void markAsRead(Long id, User user) {
        notifications.findByIdAndRecipient(id, user)
                .ifPresent(notification -> {
                    notification.setRead(true);
                    notifications.save(notification);
                });
    }

    public void markAllAsRead(User user) {
        List<Notification> list =
                notifications.findByRecipientOrderByCreatedAtDesc(user);

        for (Notification notification : list) {
            notification.setRead(true);
        }

        notifications.saveAll(list);
    }
}
