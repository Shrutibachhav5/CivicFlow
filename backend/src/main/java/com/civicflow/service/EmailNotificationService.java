
package com.civicflow.service;

import com.civicflow.entity.User;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

@Service
public class EmailNotificationService {

    private static final Logger logger =
            LoggerFactory.getLogger(EmailNotificationService.class);

    private static final DateTimeFormatter RESOLUTION_DATE_FORMAT =
            DateTimeFormatter.ofPattern(
                    "dd MMMM yyyy, hh:mm a", Locale.ENGLISH);

    private final ObjectProvider<JavaMailSender> mailSenderProvider;
    private final boolean emailEnabled;
    private final String senderAddress;

    public EmailNotificationService(
            ObjectProvider<JavaMailSender> mailSenderProvider,
            @Value("${civicflow.email.enabled:false}") boolean emailEnabled,
            @Value("${spring.mail.username:}") String senderAddress) {

        this.mailSenderProvider = mailSenderProvider;
        this.emailEnabled = emailEnabled;
        this.senderAddress = senderAddress;
    }

    // Backward-compatible method.
    public void sendNotificationEmail(
            User recipient,
            String notificationType,
            Long complaintId,
            String departmentName,
            String complaintStatus) {

        sendNotificationEmail(
                recipient,
                notificationType,
                complaintId,
                departmentName,
                complaintStatus,
                null,
                null,
                null,
                null);
    }

    public void sendNotificationEmail(
            User recipient,
            String notificationType,
            Long complaintId,
            String departmentName,
            String complaintStatus,
            String complaintTitle,
            String officerName,
            String resolutionRemarks,
            LocalDateTime resolvedAt) {

        if (recipient == null || recipient.getEmail() == null
                || recipient.getEmail().isBlank()) {

            logger.warn("Email not sent: recipient email is missing.");
            return;
        }

        if (!emailEnabled) {
            logger.debug("CivicFlow email notifications are disabled.");
            return;
        }

        JavaMailSender mailSender = mailSenderProvider.getIfAvailable();

        if (mailSender == null || senderAddress == null
                || senderAddress.isBlank()) {

            logger.warn("Email not sent: mail sender is not configured.");
            return;
        }

        String subject = buildSubject(notificationType, complaintId);

        String body = buildBody(
                recipient,
                notificationType,
                complaintId,
                departmentName,
                complaintStatus,
                complaintTitle,
                officerName,
                resolutionRemarks,
                resolvedAt);

        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(senderAddress);
        message.setTo(recipient.getEmail());
        message.setSubject(subject);
        message.setText(body);

        try {
            mailSender.send(message);

            logger.info(
                    "CivicFlow email notification sent for complaint {} to {}",
                    complaintId,
                    recipient.getEmail());

        } catch (MailException exception) {

            // Email failure must never prevent the complaint update.
            logger.error(
                    "Could not send CivicFlow email for complaint {} to {}: {}",
                    complaintId,
                    recipient.getEmail(),
                    exception.getMessage());
        }
    }

    private String buildSubject(String type, Long complaintId) {

        String complaintLabel = complaintId == null
                ? "CivicFlow"
                : "CivicFlow complaint #" + complaintId;

        return switch (type == null ? "" : type) {
            case "COMPLAINT_SUBMITTED" ->
                    complaintLabel + " - Complaint received";

            case "COMPLAINT_ASSIGNED" ->
                    complaintLabel + " - Complaint assigned";

            case "STATUS_CHANGED" ->
                    complaintLabel + " - Status updated";

            default ->
                    complaintLabel + " - New notification";
        };
    }

    private String buildBody(
            User recipient,
            String type,
            Long complaintId,
            String departmentName,
            String complaintStatus,
            String complaintTitle,
            String officerName,
            String resolutionRemarks,
            LocalDateTime resolvedAt) {

        String name = recipient.getFullName() == null
                ? "CivicFlow user"
                : recipient.getFullName();

        String complaintLabel = complaintId == null
                ? "your complaint"
                : "complaint #" + complaintId;

        StringBuilder body = new StringBuilder();

        body.append("Hello ").append(name).append(",\n\n");

        switch (type == null ? "" : type) {

            case "COMPLAINT_SUBMITTED" -> body
                    .append("Your ").append(complaintLabel)
                    .append(" has been submitted successfully to CivicFlow.\n")
                    .append("You can sign in to CivicFlow to track its progress.");

            case "COMPLAINT_ASSIGNED" -> {

                body.append("Your ").append(complaintLabel)
                        .append(" has been assigned for handling.");

                appendDetail(body, "Department", departmentName);
            }

            case "STATUS_CHANGED" -> {

                body.append("The status of ")
                        .append(complaintLabel)
                        .append(" has been updated.");

                appendDetail(body, "Complaint title", complaintTitle);
                appendDetail(body, "New status",
                        complaintStatus == null
                                ? null
                                : complaintStatus.replace('_', ' '));

                appendDetail(body, "Department", departmentName);

                if ("RESOLVED".equalsIgnoreCase(complaintStatus)) {

                    body.append("\n\nRESOLUTION DETAILS\n");

                    appendDetail(body, "Resolved by", officerName);
                    appendDetail(body, "Resolution remarks", resolutionRemarks);

                    if (resolvedAt != null) {
                        appendDetail(
                                body,
                                "Resolved on",
                                resolvedAt.format(RESOLUTION_DATE_FORMAT));
                    }
                }
            }

            default -> body.append(
                    "You have a new notification in CivicFlow.");
        }

        body.append("\n\nThank you,\nCivicFlow Team\n")
                .append("This is an automated email. Please do not reply.");

        return body.toString();
    }

    private void appendDetail(
            StringBuilder body,
            String label,
            String value) {

        if (value != null && !value.isBlank()) {
            body.append("\n")
                    .append(label)
                    .append(": ")
                    .append(value.trim());
        }
    }
}
