# Dashboard Module

## Dashboard Flow

```mermaid
graph TB
    Mount["DashboardScreen Mount"] --> Fetch["useDashboard.fetchDashboard()"]
    Fetch --> Parallel["Parallel API Calls"]
    Parallel --> C1["GET /customers"]
    Parallel --> C2["GET /plans/active"]
    Parallel --> C3["GET /products/active"]
    Parallel --> C4["GET /users"]
    Parallel --> C5["GET /claims?page=0&size=100"]
    Parallel --> C6["GET /claims?page=0&size=5"]
    Parallel --> C7["GET /policies?page=0&size=5"]

    C1 --> Aggregate["Aggregate Stats"]
    C2 --> Aggregate
    C3 --> Aggregate
    C4 --> Aggregate

    C5 --> ClaimsCalc["Claims Calculation"]
    ClaimsCalc --> Pending["Pending Claims"]
    ClaimsCalc --> Reviewed["Reviewed Claims"]

    C6 --> RecentClaims["Recent Claims List"]
    C7 --> RecentPolicies["Recent Policies List"]

    Aggregate --> Render["Render Dashboard"]
    Pending --> Render
    Reviewed --> Render
    RecentClaims --> Render
    RecentPolicies --> Render
```

## Dashboard Components

```mermaid
graph TB
    DS["DashboardScreen"]
    DS --> Welcome["Welcome Section"]
    DS --> Profile["ProfileCard"]
    DS --> StatsOverview["Stats Overview"]
    DS --> ClaimsSummary["Claims Summary"]
    DS --> RecentClaims["Recent Claims"]
    DS --> RecentPolicies["Recent Policies"]

    StatsOverview --> SC1["StatCard - Customers"]
    StatsOverview --> SC2["StatCard - Active Policies"]
    StatsOverview --> SC3["StatCard - Products"]
    StatsOverview --> SC4["StatCard - Active Users"]

    ClaimsSummary --> SC5["StatCard - Pending"]
    ClaimsSummary --> SC6["StatCard - Reviewed"]

    RecentClaims --> DC1["DashboardCard"]
    RecentClaims --> DC2["DashboardCard"]
    RecentClaims --> DC3["DashboardCard"]

    RecentPolicies --> DC4["DashboardCard"]
    RecentPolicies --> DC5["DashboardCard"]
```

## Stats Calculation Logic

The dashboard makes 7 parallel API calls (as the backend does not have a unified `/dashboard/stats` endpoint):

1. **Total Customers**: Count from `GET /customers`
2. **Active Policies**: Count from `GET /plans/active`
3. **Total Products**: Count from `GET /products/active`
4. **Active Users**: Count from `GET /users`
5. **Pending Claims**: Filter claims where status is `SUBMITTED` or `UNDER_REVIEW`
6. **Reviewed Claims**: Filter claims where status is `APPROVED`, `REJECTED`, or `REVIEWED`
7. **Recent Claims**: First 5 from `GET /claims`
8. **Recent Policies**: First 5 from `GET /policies`

## Pull to Refresh

The dashboard supports pull-to-refresh via `RefreshControl`. Pulling down triggers `useDashboard.refresh()` which re-fetches all dashboard data in parallel.

## Empty States

When no data is available for recent claims or policies, an `EmptyState` component with an inbox icon is displayed instead of an empty list.
