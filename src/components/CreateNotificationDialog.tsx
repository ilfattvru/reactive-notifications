import * as React from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, MenuItem, Stack
} from '@mui/material';
import type { NotificationItem, NotificationType } from '../types';

type Props = {
  open: boolean;
  onClose: () => void;
  onCreate: (payload: Omit<NotificationItem, 'id'|'createdAt'|'isRead'> & { text: string }) => void;
};

const types: { value: NotificationType; label: string }[] = [
  { value: 'info', label: 'Информация' },
  { value: 'success', label: 'Успех' },
  { value: 'warning', label: 'Предупреждение' },
  { value: 'error', label: 'Ошибка' },
];

export default function CreateNotificationDialog({ open, onClose, onCreate }: Props) {
  const [text, setText] = React.useState('');
  const [type, setType] = React.useState<NotificationType>('info');
  const [reason, setReason] = React.useState<string>('');

  const canSubmit = text.trim().length > 0;

  const handleSubmit = () => {
    if (!canSubmit) return;
    onCreate({
      text: text.trim(),
      type,
      reason: reason.trim() ? reason.trim() : null,
    });
    setText('');
    setType('info');
    setReason('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Создать системное уведомление</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Текст уведомления"
            value={text}
            onChange={(e) => setText(e.target.value)}
            multiline minRows={3}
            slotProps={{ htmlInput: { maxLength: 400 } }}
            helperText={`${text.length}/500`}
          />
          <TextField
            select
            label="Тип"
            value={type}
            onChange={(e) => setType(e.target.value as NotificationType)}
          >
            {types.map(t => (
              <MenuItem key={t.value} value={t.value}>{t.label}</MenuItem>
            ))}
          </TextField>
          <TextField
            label="Причина (опционально)"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            multiline minRows={2}
            slotProps={{ htmlInput: { maxLength: 400 } }}
            helperText={`${reason.length}/400`}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Отмена</Button>
        <Button onClick={handleSubmit} variant="contained" disabled={!canSubmit}>Отправить</Button>
      </DialogActions>
    </Dialog>
  );
}
