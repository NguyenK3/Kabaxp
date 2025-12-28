import * as React from "react";
import { getJobAlertsEnabled, setJobAlertsEnabled } from "@/api/jobAlerts";

type JobAlertsSettingState = {
  enabled: boolean | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  toggle: (next: boolean) => Promise<boolean>;
};

export function useJobAlertsSetting(
  isLoggedIn: boolean
): JobAlertsSettingState {
  const [enabled, setEnabled] = React.useState<boolean | null>(null);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string | null>(null);

  const refresh = React.useCallback(async () => {
    if (!isLoggedIn) return;
    setLoading(true);
    setError(null);

    try {
      const v = await getJobAlertsEnabled();
      setEnabled(v);
    } catch {
      // Giữ nguyên trạng thái hiện có nếu lỗi
      setError("Không thể tải trạng thái Job Alerts. Vui lòng thử lại.");
      if (enabled === null) setEnabled(false);
    } finally {
      setLoading(false);
    }
  }, [isLoggedIn]); // eslint-disable-line react-hooks/exhaustive-deps

  React.useEffect(() => {
    if (!isLoggedIn) return;
    void refresh();
  }, [isLoggedIn, refresh]);

  const toggle = React.useCallback(
    async (next: boolean) => {
      if (!isLoggedIn) return false;

      // optimistic update
      const prev = enabled;
      setEnabled(next);
      setLoading(true);
      setError(null);

      try {
        const saved = await setJobAlertsEnabled(next);
        setEnabled(saved);
        return saved;
      } catch {
        // rollback
        setEnabled(prev ?? false);
        setError("Không thể cập nhật cài đặt. Vui lòng thử lại.");
        throw new Error("Failed to update job alerts setting.");
      } finally {
        setLoading(false);
      }
    },
    [enabled, isLoggedIn]
  );

  return { enabled, loading, error, refresh, toggle };
}
