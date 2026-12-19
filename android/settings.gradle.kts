pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "LaydAi"

include(
    ":app",
    ":core:model",
    ":core:designsystem",
    ":core:storage",
    ":core:network",
    ":core:domain",
    ":feature:auth",
    ":feature:home",
    ":feature:chat",
    ":feature:settings",
    ":feature:integrations"
)
