# Architecture

## Application Architecture

```mermaid
graph TB
    subgraph Presentation["Presentation Layer"]
        Screens["Screens"]
        Components["Reusable Components"]
    end

    subgraph Business["Business Logic Layer"]
        Hooks["Custom Hooks"]
        Context["Context Providers"]
    end

    subgraph Data["Data Layer"]
        Services["Services"]
        API["API Client (Axios)"]
        Storage["AsyncStorage"]
    end

    subgraph External["External"]
        Backend["Spring Boot Backend"]
        DB["Database"]
    end

    Screens --> Hooks
    Screens --> Components
    Hooks --> Services
    Hooks --> Context
    Context --> Storage
    Services --> API
    API --> Backend
    Backend --> DB
```

## Clean Architecture Layers

```mermaid
graph LR
    subgraph P["Presentation"]
        S[Screen]
        C[Component]
    end

    subgraph N["Navigation"]
        NAV[Navigator]
    end

    subgraph BL["Business Logic"]
        H[Hook]
        CTX[Context]
    end

    subgraph SL["Service Layer"]
        SVC[Service]
    end

    subgraph AL["API Layer"]
        AX[Axios Client]
    end

    subgraph BE["Backend"]
        API[Spring Boot API]
    end

    S --> NAV
    S --> H
    C --> H
    H --> CTX
    H --> SVC
    SVC --> AX
    AX --> API
```

## Provider Hierarchy

```mermaid
graph TB
    App["App.js"] --> GRH["GestureHandlerRootView"]
    GRH --> SAP["SafeAreaProvider"]
    SAP --> TP["ThemeProvider"]
    TP --> AP["AuthProvider"]
    AP --> NAV["RootNavigator"]
```
