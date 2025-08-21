import * as React from "react";
import {
    AppBar,
    Toolbar,
    Typography,
    Container,
    Button,
    CssBaseline,
    Stack,
    Pagination,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import { v4 as uuidv4 } from "uuid";

import type { NotificationItem } from "./types";
import { fetchInitialNotifications } from "./api/notifications";
import { loadNotifications, saveNotifications } from "./utils/storage";

import NotificationsBoard from "./components/NotificationsBoard";
import CreateNotificationDialog from "./components/CreateNotificationDialog";
import ReasonDialog from "./components/ReasonDialog";

import "./App.css";

const PAGE_SIZE = 10;

export default function App() {
    const [items, setItems] = React.useState<NotificationItem[]>([]);
    const [createOpen, setCreateOpen] = React.useState(false);
    const [reasonItem, setReasonItem] = React.useState<NotificationItem | null>(
        null
    );
    const [page, setPage] = React.useState(1);

    // Инициализация
    React.useEffect(() => {
        const cached = loadNotifications();
        if (cached) {
            setItems(cached);
        } else {
            fetchInitialNotifications().then(setItems).catch(console.error);
        }
    }, []);

    const persist = (next: NotificationItem[]) => {
        // Important: synchronous update to avoid DnD jumpiness
        setItems(next);
        saveNotifications(next);
    };

    const handleCreate = (
        payload: Omit<NotificationItem, "id" | "createdAt" | "isRead"> & {
            text: string;
        }
    ) => {
        const next: NotificationItem = {
            id: uuidv4(),
            text: payload.text,
            reason: payload.reason ?? null,
            type: payload.type,
            isRead: false,
            createdAt: new Date().toISOString(),
        };
        const updated = [next, ...items];
        persist(updated);
        setPage(1); // новое уведомление сразу видно
    };

    const markAsRead = (id: string) => {
        const updated = items.map((i) => (i.id === id ? { ...i, isRead: true } : i));
        persist(updated);
    };

    const markAllRead = () => {
        if (items.every((i) => i.isRead)) return;
        const updated = items.map((i) => ({ ...i, isRead: true }));
        persist(updated);
    };

    // Пагинация
    const { totalPages, safePage, start, pageItems } = React.useMemo(() => {
        const tp = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
        const sp = Math.min(page, tp);
        const s = (sp - 1) * PAGE_SIZE;
        const e = Math.min(s + PAGE_SIZE, items.length);
        return {
            totalPages: tp,
            safePage: sp,
            start: s,
            pageItems: items.slice(s, e),
        };
    }, [items, page]);

    // Переупорядочивание в пределах текущей страницы, применяем к общему массиву с учётом смещения
    const handleReorderOnPage = (
        oldIndexOnPage: number,
        newIndexOnPage: number
    ) => {
        const from = start + oldIndexOnPage;
        const to = start + newIndexOnPage;
        if (from === to) return;

        const next = items.slice();
        const [moved] = next.splice(from, 1);
        next.splice(to, 0, moved);
        persist(next);
    };

    const unreadExists = React.useMemo(() => items.some((i) => !i.isRead), [items]);

    return (
        <>
            <CssBaseline />
            <AppBar position="sticky" elevation={1}>
                <Toolbar>
                    <Typography variant="h5" sx={{ flex: 1 }}>
                        Панель уведомлений
                    </Typography>
                    <Stack direction="row" spacing={1}>
                        <Button
                            variant="contained"
                            startIcon={<DoneAllIcon />}
                            onClick={markAllRead}
                            disabled={!unreadExists}>
                            Прочитать всё
                        </Button>
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<AddIcon />}
                            onClick={() => setCreateOpen(true)}>
                            Создать уведомление
                        </Button>
                    </Stack>
                </Toolbar>
            </AppBar>

            <Container sx={{ py: 3 }}>
                <NotificationsBoard
                    items={pageItems}
                    onRead={markAsRead}
                    onShowReason={(it) => setReasonItem(it)}
                    onReorder={handleReorderOnPage}
                />

                {/* Пагинация */}
                <Stack alignItems="center" sx={{ mt: 2 }}>
                    <Pagination
                        count={totalPages}
                        page={safePage}
                        onChange={(_, p) => setPage(p)}
                        color="primary"
                    />
                </Stack>
            </Container>

            <CreateNotificationDialog
                open={createOpen}
                onClose={() => setCreateOpen(false)}
                onCreate={handleCreate}
            />
            <ReasonDialog
                item={reasonItem}
                onClose={() => setReasonItem(null)}
                onMarkRead={(id) => {
                  markAsRead(id);         
                  setReasonItem(prev =>
                      prev && prev.id === id ? { ...prev, isRead: true } : prev);
                }}
            />
        </>
    );
}
