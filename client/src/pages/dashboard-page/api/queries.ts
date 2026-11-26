import { queryOptions } from "@tanstack/react-query"
import { dashboardApi, dashboardKeys } from "./dashboardApi";

export const dashboardQueries = {
    overview: () => queryOptions({
        queryKey: [...dashboardKeys.info],
        queryFn: () => dashboardApi.getInfo()
    })
}