
package com.cleantrack.controller;

import com.cleantrack.dto.NotificationResponse;
import com.cleantrack.entity.User;
import com.cleantrack.service.AuthService;
import com.cleantrack.service.NotificationService;
import java.util.List;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notifications;
    private final AuthService auth;

    public NotificationController(
            NotificationService notifications,
            AuthService auth) {
        this.notifications = notifications;
        this.auth = auth;
    }

    @GetMapping
    public List<NotificationResponse> getMyNotifications(
            Authentication authentication) {

        User user = auth.currentUser(authentication.getName());

        return notifications.getMyNotifications(user);
    }

    @GetMapping("/unread-count")
    public long getUnreadCount(Authentication authentication) {

        User user = auth.currentUser(authentication.getName());

        return notifications.getUnreadCount(user);
    }

    @PutMapping("/{id}/read")
    public void markAsRead(
            @PathVariable Long id,
            Authentication authentication) {

        User user = auth.currentUser(authentication.getName());

        notifications.markAsRead(id, user);
    }

    @PutMapping("/read-all")
    public void markAllAsRead(Authentication authentication) {

        User user = auth.currentUser(authentication.getName());

        notifications.markAllAsRead(user);
    }
}
