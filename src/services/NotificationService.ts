import * as Notifications from 'expo-notifications';

export class NotificationService {
  async requestPermission(): Promise<boolean> {
    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
  }

  async scheduleFinishNotification(afterSeconds: number): Promise<string> {
    try {
      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Workout Complete',
          body: 'Your interval workout has finished!',
          sound: 'archive_normal.mp3',
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: afterSeconds,
        },
      });
      return id;
    } catch {
      return '';
    }
  }

  async cancelAll(): Promise<void> {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch {
      // not available on web
    }
  }
}
