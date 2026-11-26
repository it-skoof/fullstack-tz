import { apiClient } from "@/shared/api/client";
import { configureKeys } from "@/shared/lib/configureKeys";
import type { DashboardStats } from "../model/types";



export const dashboardKeys = configureKeys<"dashboard", 'info'>('dashboard', 'info');

export const dashboardApi = {
    getInfo: async () => apiClient.get('/dashboard').json<DashboardStats>()
}


