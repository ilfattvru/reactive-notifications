import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, Stack, Chip } from '@mui/material';
import type { NotificationItem } from '../types';

type Props = {
  item: NotificationItem | null;
  onClose: () => void;
  onMarkRead: (id: string) => void;
};

export default function ReasonDialog({ item, onClose, onMarkRead }: Props) {
  const isOpen = Boolean(item && item.reason);
  const handleMarkRead = () => {
    if (item && !item.isRead) {
        onMarkRead(item.id);
    }
  };

  return (
    <Dialog open={isOpen} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Причина</DialogTitle>
      <DialogContent>
        {item && (
          <Stack spacing={1.5} sx={{ mt: 0.5 }}>
            {/* Название (текст уведомления) */}
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              {item.text}
            </Typography>

            {/* Статус */}
            <Stack direction="row" spacing={1}>
              {item.isRead ? (
                <Chip label="Прочитано" size="small" color="default" />
              ) : (
                <Chip label="Непрочитано" size="small" color="error" variant="outlined" />
              )}
            </Stack>

            {/* Причина */}
            <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'pre-wrap' }}>
              {item.reason}
            </Typography>
          </Stack>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Закрыть</Button>
        <Button
          onClick={handleMarkRead}
          variant="contained"
          disabled={!item || item.isRead}
        >
          Прочитать
        </Button>
      </DialogActions>
    </Dialog>
  );
}
