import * as React from 'react';
import {
  Card, CardContent, CardActions, Chip, Button, Stack, Typography, Tooltip
} from '@mui/material';
import type { ChipProps } from '@mui/material/Chip';
import InfoIcon from '@mui/icons-material/Info';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';
import ErrorIcon from '@mui/icons-material/Error';
import type { NotificationItem } from '../types';

type Props = {
  item: NotificationItem;
  onRead: (id: string) => void;
  onShowReason: (item: NotificationItem) => void;
};

function mainIcons(type: NotificationItem['type']) {
    switch (type) {
      case 'success': return <CheckCircleIcon fontSize="large" color='success' />;
      case 'warning': return <WarningIcon fontSize="large" color='warning' />;
      case 'error':   return <ErrorIcon fontSize="large" color='error' />;
      default:        return <InfoIcon fontSize="large" color='info' />;
    }
}

function meta(type: NotificationItem['type']) {
  switch (type) {
    case 'success': return { color: 'success', icon: <CheckCircleIcon fontSize="small" />, label: 'Успех' };
    case 'warning': return { color: 'warning', icon: <WarningIcon fontSize="small" />, label: 'Предупреждение' };
    case 'error':   return { color: 'error',   icon: <ErrorIcon fontSize="small" />,   label: 'Ошибка' };
    default:        return { color: 'info',    icon: <InfoIcon fontSize="small" />,    label: 'Информация' };
  }
}

export default React.memo(function NotificationItemCard({ item, onRead, onShowReason }: Props) {
  const m = meta(item.type);
  const date = new Date(item.createdAt);
  const dateStr = date.toLocaleString();

  return (
    <Card variant="outlined" sx={{ opacity: item.isRead ? 0.75 : 1, cursor: 'grab' }}>
      <CardContent sx={{ minHeight: 100 }}>
        <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
            <Chip color={m.color as ChipProps['color']} label={m.label} size="small" />
            {!item.isRead && <Chip color="error" variant="outlined" label="Непрочитано" size="small" />}
            <Tooltip title={dateStr}>
              <Typography variant="caption" color="text.secondary">
                {date.toLocaleDateString()} {date.toLocaleTimeString()}
              </Typography>
            </Tooltip>
          </Stack>
          <Stack direction="row" spacing={1}>
              <Button size="small" variant="contained" onClick={() => onRead(item.id)} disabled={item.isRead}>
                Прочитать
              </Button>
            {item.reason && (
              <Button size="small" onClick={() => onShowReason(item)}>
                Причина
              </Button>
            )}
          </Stack>
        </Stack>
        <Stack direction='row' spacing={1} alignItems='center' mt={5}>
          {mainIcons(item.type)}
          <Typography sx={{ mt: 1.5 }}>{item.text}</Typography>
        </Stack>
      </CardContent>
      <CardActions />
    </Card>
  );
});
