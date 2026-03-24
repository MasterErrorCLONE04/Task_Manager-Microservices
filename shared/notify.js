const NOTIFICATION_SERVICE_URL = process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:4003';

async function notify(userId, type, message) {
  try {
    const response = await fetch(`${NOTIFICATION_SERVICE_URL}/api/notifications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId, type, message })
    });

    if (!response.ok) {
      console.error(`[Notify] Error sending notification: ${response.status}`);
    }
  } catch (error) {
    // Don't block the main operation if notification fails
    console.error('[Notify] Notification service unavailable:', error.message);
  }
}

module.exports = { notify };
