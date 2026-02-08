export type Language = 'en' | 'es' | 'id';

export const translations = {
  en: {
    sidebar: {
      dashboard: 'Dashboard',
      alerts: 'Alerts',
      reports: 'Reports',
      settings: 'Settings',
      assets: 'Assets',
      rules: 'Rules',
      incidents: 'Incidents',
      threatMap: 'Threat Map',
      liveTraffic: 'Live Traffic',
      logs: 'Logs',
      response: 'Response',
      logout: 'Logout'
    },
    dashboardPage: {
      title: 'Command Center',
      systemStatus: 'System Status',
      operational: 'OPERATIONAL',
      defcon: 'Defcon Level',
      liveUpdates: 'Live Updates',
      paused: 'Paused',
      stats: {
        threats: 'Total Threats',
        successRate: 'Success Rate',
        activeIncidents: 'Active Incidents',
        networkLoad: 'Network Load'
      },
      charts: {
        trafficAnalysis: 'Real-time Traffic Analysis',
        systemResources: 'System Resources',
        globalThreatMap: 'Global Threat Map',
        attackVectors: 'Attack Vectors',
        activityFeed: 'Live Activity Feed'
      }
    },
    alertsPage: {
      title: 'Security Alerts',
      subtitle: 'Real-time threat detection feed',
      liveFeedActive: 'Live Feed Active',
      resumeFeed: 'Resume Feed',
      export: 'Export',
      stats: {
        total: 'Total Alerts',
        critical: 'Critical',
        high: 'High Severity',
        new: 'New Unread'
      },
      searchPlaceholder: 'Search alerts...',
      filters: {
        allSeverities: 'All Severities',
        allStatuses: 'All Statuses'
      },
      table: {
        selected: 'selected'
      }
    },
    incidentsPage: {
      title: 'Security Incidents',
      subtitle: 'Real-time incident response and management',
      liveUpdates: 'Live Updates',
      paused: 'Paused',
      stats: {
        total: 'Total Incidents',
        critical: 'Critical Priority',
        active: 'Active Investigations',
        mitigated: 'Mitigated Today'
      },
      searchPlaceholder: 'Search by ID, Type, or Target...',
      filters: {
        allSeverities: 'All Severities',
        allStatuses: 'All Statuses'
      },
      list: {
        target: 'Target',
        details: 'Details',
        noIncidents: 'No incidents found',
        noIncidentsDesc: 'Try adjusting your filters or search query.'
      }
    },
    settings: {
      title: 'Settings',
      subtitle: 'Manage your workspace, connections, and preferences',
      save: 'Save Changes',
      saving: 'Saving...',
      tabs: {
        general: 'General',
        account: 'Account',
        notifications: 'Notifications',
        security: 'Security',
        integrations: 'Integrations',
        api: 'API Keys'
      },
      general: {
        title: 'General Preferences',
        workspaceName: 'Workspace Name',
        timezone: 'Timezone',
        language: 'Language'
      },
      account: {
        title: 'Profile & Account',
        changeAvatar: 'Change Avatar',
        fullName: 'Full Name',
        email: 'Email Address',
        role: 'Role',
        avatarHelp: 'Recommended size: 200x200px'
      },
      notifications: {
        title: 'Notification Preferences',
        securityAlerts: 'Critical Security Alerts',
        systemHealth: 'System Health Reports',
        newDevice: 'New Device Detected',
        weeklySummaries: 'Weekly Summaries',
        emailDigest: 'Email Digest',
        descriptions: {
          securityAlerts: 'Get notified immediately about high-risk threats',
          systemHealth: 'Daily updates on server performance',
          newDevice: 'When a new device accesses the dashboard',
          weeklySummaries: 'A digest of the week\'s activity',
          emailDigest: 'Receive daily email reports'
        }
      },
      security: {
        title: 'Security Configuration',
        twoFactor: 'Two-Factor Authentication (2FA)',
        enable2FA: 'Enable 2FA',
        disable2FA: 'Disable 2FA',
        changePassword: 'Change Password',
        currentPassword: 'Current Password',
        newPassword: 'New Password',
        confirmPassword: 'Confirm Password'
      },
      integrations: {
        title: 'Integrations & Connections',
        connect: 'Connect',
        disconnect: 'Disconnect',
        connected: 'Connected',
        disconnected: 'Disconnected',
        test: 'Test',
        needMore: 'Need more integrations?',
        marketplaceDesc: 'Check our marketplace for 50+ other security tools.',
        browseMarketplace: 'Browse Marketplace',
        descriptions: {
          slack: 'Receive alerts in #security-ops',
          github: 'Sync issues from vulnerability reports',
          jira: 'Create tickets for critical incidents',
          aws: 'Monitor infrastructure logs and metrics',
          pagerduty: 'Trigger incidents for on-call teams'
        }
      },
      api: {
        title: 'API Keys & Access Tokens',
        generate: 'Generate New API Key',
        revoke: 'Revoke Key',
        copy: 'Copy Key',
        active: 'Active',
        created: 'Created',
        lastUsed: 'Last used',
        justNow: 'Just now',
        never: 'Never'
      },
      toasts: {
        testingConnection: 'Testing connection...',
        connectionVerified: 'Connection verified successfully!',
        apiKeyCopied: 'API Key copied to clipboard',
        avatarUpdated: 'Avatar updated successfully',
        settingsSaved: 'Settings saved successfully',
        apiKeyGenerated: 'New API key generated',
        apiKeyRevoked: 'API key revoked',
        connected: 'connected',
        disconnected: 'disconnected',
        twoFactorEnabled: '2FA Enabled',
        twoFactorDisabled: '2FA Disabled'
      }
    }
  },
  es: {
    sidebar: {
      dashboard: 'Panel de Control',
      alerts: 'Alertas',
      reports: 'Informes',
      settings: 'Configuración',
      assets: 'Activos',
      rules: 'Reglas',
      incidents: 'Incidentes',
      threatMap: 'Mapa de Amenazas',
      liveTraffic: 'Tráfico en Vivo',
      logs: 'Registros',
      response: 'Respuesta',
      logout: 'Cerrar Sesión'
    },
    dashboardPage: {
      title: 'Centro de Comando',
      systemStatus: 'Estado del Sistema',
      operational: 'OPERACIONAL',
      defcon: 'Nivel Defcon',
      liveUpdates: 'Actualizaciones en Vivo',
      paused: 'Pausado',
      stats: {
        threats: 'Amenazas Totales',
        successRate: 'Tasa de Éxito',
        activeIncidents: 'Incidentes Activos',
        networkLoad: 'Carga de Red'
      },
      charts: {
        trafficAnalysis: 'Análisis de Tráfico en Tiempo Real',
        systemResources: 'Recursos del Sistema',
        globalThreatMap: 'Mapa Global de Amenazas',
        attackVectors: 'Vectores de Ataque',
        activityFeed: 'Feed de Actividad en Vivo'
      }
    },
    alertsPage: {
      title: 'Alertas de Seguridad',
      subtitle: 'Feed de detección de amenazas en tiempo real',
      liveFeedActive: 'Feed en Vivo Activo',
      resumeFeed: 'Reanudar Feed',
      export: 'Exportar',
      stats: {
        total: 'Total de Alertas',
        critical: 'Crítico',
        high: 'Alta Severidad',
        new: 'Nuevo Sin Leer'
      },
      searchPlaceholder: 'Buscar alertas...',
      filters: {
        allSeverities: 'Todas las Severidades',
        allStatuses: 'Todos los Estados'
      },
      table: {
        selected: 'seleccionado'
      }
    },
    incidentsPage: {
      title: 'Incidentes de Seguridad',
      subtitle: 'Respuesta y gestión de incidentes en tiempo real',
      liveUpdates: 'Actualizaciones en Vivo',
      paused: 'Pausado',
      stats: {
        total: 'Incidentes Totales',
        critical: 'Prioridad Crítica',
        active: 'Investigaciones Activas',
        mitigated: 'Mitigado Hoy'
      },
      searchPlaceholder: 'Buscar por ID, Tipo o Objetivo...',
      filters: {
        allSeverities: 'Todas las Severidades',
        allStatuses: 'Todos los Estados'
      },
      list: {
        target: 'Objetivo',
        details: 'Detalles',
        noIncidents: 'No se encontraron incidentes',
        noIncidentsDesc: 'Intenta ajustar tus filtros o búsqueda.'
      }
    },
    settings: {
      title: 'Configuración',
      subtitle: 'Administra tu espacio de trabajo, conexiones y preferencias',
      save: 'Guardar Cambios',
      saving: 'Guardando...',
      tabs: {
        general: 'General',
        account: 'Cuenta',
        notifications: 'Notificaciones',
        security: 'Seguridad',
        integrations: 'Integraciones',
        api: 'Claves API'
      },
      general: {
        title: 'Preferencias Generales',
        workspaceName: 'Nombre del Espacio de Trabajo',
        timezone: 'Zona Horaria',
        language: 'Idioma'
      },
      account: {
        title: 'Perfil y Cuenta',
        changeAvatar: 'Cambiar Avatar',
        fullName: 'Nombre Completo',
        email: 'Dirección de Correo',
        role: 'Rol',
        avatarHelp: 'Tamaño recomendado: 200x200px'
      },
      notifications: {
        title: 'Preferencias de Notificación',
        securityAlerts: 'Alertas de Seguridad Críticas',
        systemHealth: 'Informes de Salud del Sistema',
        newDevice: 'Nuevo Dispositivo Detectado',
        weeklySummaries: 'Resúmenes Semanales',
        emailDigest: 'Resumen por Correo',
        descriptions: {
          securityAlerts: 'Recibe notificaciones inmediatas sobre amenazas de alto riesgo',
          systemHealth: 'Actualizaciones diarias sobre el rendimiento del servidor',
          newDevice: 'Cuando un nuevo dispositivo accede al panel',
          weeklySummaries: 'Un resumen de la actividad de la semana',
          emailDigest: 'Recibe informes diarios por correo'
        }
      },
      security: {
        title: 'Configuración de Seguridad',
        twoFactor: 'Autenticación de Dos Factores (2FA)',
        enable2FA: 'Habilitar 2FA',
        disable2FA: 'Deshabilitar 2FA',
        changePassword: 'Cambiar Contraseña',
        currentPassword: 'Contraseña Actual',
        newPassword: 'Nueva Contraseña',
        confirmPassword: 'Confirmar Contraseña'
      },
      integrations: {
        title: 'Integraciones y Conexiones',
        connect: 'Conectar',
        disconnect: 'Desconectar',
        connected: 'Conectado',
        disconnected: 'Desconectado',
        test: 'Prueba',
        needMore: '¿Necesitas más integraciones?',
        marketplaceDesc: 'Revisa nuestro mercado para más de 50 herramientas de seguridad.',
        browseMarketplace: 'Explorar Mercado',
        descriptions: {
          slack: 'Recibe alertas en #security-ops',
          github: 'Sincroniza problemas desde informes de vulnerabilidad',
          jira: 'Crea tickets para incidentes críticos',
          aws: 'Monitorea registros y métricas de infraestructura',
          pagerduty: 'Activa incidentes para equipos de guardia'
        }
      },
      api: {
        title: 'Claves API y Tokens de Acceso',
        generate: 'Generar Nueva Clave API',
        revoke: 'Revocar Clave',
        copy: 'Copiar Clave',
        active: 'Activo',
        created: 'Creado',
        lastUsed: 'Último uso',
        justNow: 'Justo ahora',
        never: 'Nunca'
      },
      toasts: {
        testingConnection: 'Probando conexión...',
        connectionVerified: '¡Conexión verificada exitosamente!',
        apiKeyCopied: 'Clave API copiada al portapapeles',
        avatarUpdated: 'Avatar actualizado exitosamente',
        settingsSaved: 'Configuración guardada exitosamente',
        apiKeyGenerated: 'Nueva clave API generada',
        apiKeyRevoked: 'Clave API revocada',
        connected: 'conectado',
        disconnected: 'desconectado',
        twoFactorEnabled: '2FA Habilitado',
        twoFactorDisabled: '2FA Deshabilitado'
      }
    }
  },
  id: {
    sidebar: {
      dashboard: 'Dasbor',
      alerts: 'Peringatan',
      reports: 'Laporan',
      settings: 'Pengaturan',
      assets: 'Aset',
      rules: 'Aturan',
      incidents: 'Insiden',
      threatMap: 'Peta Ancaman',
      liveTraffic: 'Lalu Lintas Langsung',
      logs: 'Log',
      response: 'Respons',
      logout: 'Keluar'
    },
    dashboardPage: {
      title: 'Pusat Komando',
      systemStatus: 'Status Sistem',
      operational: 'OPERASIONAL',
      defcon: 'Level Defcon',
      liveUpdates: 'Update Langsung',
      paused: 'Dijeda',
      stats: {
        threats: 'Total Ancaman',
        successRate: 'Tingkat Keberhasilan',
        activeIncidents: 'Insiden Aktif',
        networkLoad: 'Beban Jaringan'
      },
      charts: {
        trafficAnalysis: 'Analisis Lalu Lintas Real-time',
        systemResources: 'Sumber Daya Sistem',
        globalThreatMap: 'Peta Ancaman Global',
        attackVectors: 'Vektor Serangan',
        activityFeed: 'Feed Aktivitas Langsung'
      }
    },
    alertsPage: {
      title: 'Peringatan Keamanan',
      subtitle: 'Feed deteksi ancaman waktu nyata',
      liveFeedActive: 'Feed Langsung Aktif',
      resumeFeed: 'Lanjutkan Feed',
      export: 'Ekspor',
      stats: {
        total: 'Total Peringatan',
        critical: 'Kritis',
        high: 'Keparahan Tinggi',
        new: 'Baru Belum Dibaca'
      },
      searchPlaceholder: 'Cari peringatan...',
      filters: {
        allSeverities: 'Semua Tingkat Keparahan',
        allStatuses: 'Semua Status'
      },
      table: {
        selected: 'dipilih'
      }
    },
    incidentsPage: {
      title: 'Insiden Keamanan',
      subtitle: 'Respons dan manajemen insiden waktu nyata',
      liveUpdates: 'Update Langsung',
      paused: 'Dijeda',
      stats: {
        total: 'Total Insiden',
        critical: 'Prioritas Kritis',
        active: 'Investigasi Aktif',
        mitigated: 'Dimitigasi Hari Ini'
      },
      searchPlaceholder: 'Cari berdasarkan ID, Tipe, atau Target...',
      filters: {
        allSeverities: 'Semua Tingkat Keparahan',
        allStatuses: 'Semua Status'
      },
      list: {
        target: 'Target',
        details: 'Detail',
        noIncidents: 'Tidak ada insiden ditemukan',
        noIncidentsDesc: 'Coba sesuaikan filter atau pencarian Anda.'
      }
    },
    settings: {
      title: 'Pengaturan',
      subtitle: 'Kelola ruang kerja, koneksi, dan preferensi Anda',
      save: 'Simpan Perubahan',
      saving: 'Menyimpan...',
      tabs: {
        general: 'Umum',
        account: 'Akun',
        notifications: 'Notifikasi',
        security: 'Keamanan',
        integrations: 'Integrasi',
        api: 'Kunci API'
      },
      general: {
        title: 'Preferensi Umum',
        workspaceName: 'Nama Ruang Kerja',
        timezone: 'Zona Waktu',
        language: 'Bahasa'
      },
      account: {
        title: 'Profil & Akun',
        changeAvatar: 'Ubah Avatar',
        fullName: 'Nama Lengkap',
        email: 'Alamat Email',
        role: 'Peran',
        avatarHelp: 'Ukuran yang disarankan: 200x200px'
      },
      notifications: {
        title: 'Preferensi Notifikasi',
        securityAlerts: 'Peringatan Keamanan Kritis',
        systemHealth: 'Laporan Kesehatan Sistem',
        newDevice: 'Perangkat Baru Terdeteksi',
        weeklySummaries: 'Ringkasan Mingguan',
        emailDigest: 'Intisari Email',
        descriptions: {
          securityAlerts: 'Dapatkan pemberitahuan segera tentang ancaman berisiko tinggi',
          systemHealth: 'Pembaruan harian tentang kinerja server',
          newDevice: 'Ketika perangkat baru mengakses dasbor',
          weeklySummaries: 'Ringkasan aktivitas minggu ini',
          emailDigest: 'Terima laporan email harian'
        }
      },
      security: {
        title: 'Konfigurasi Keamanan',
        twoFactor: 'Autentikasi Dua Faktor (2FA)',
        enable2FA: 'Aktifkan 2FA',
        disable2FA: 'Nonaktifkan 2FA',
        changePassword: 'Ubah Kata Sandi',
        currentPassword: 'Kata Sandi Saat Ini',
        newPassword: 'Kata Sandi Baru',
        confirmPassword: 'Konfirmasi Kata Sandi'
      },
      integrations: {
        title: 'Integrasi & Koneksi',
        connect: 'Hubungkan',
        disconnect: 'Putuskan',
        connected: 'Terhubung',
        disconnected: 'Terputus',
        test: 'Tes',
        needMore: 'Butuh lebih banyak integrasi?',
        marketplaceDesc: 'Cek marketplace kami untuk 50+ alat keamanan lainnya.',
        browseMarketplace: 'Jelajahi Marketplace',
        descriptions: {
          slack: 'Terima peringatan di #security-ops',
          github: 'Sinkronisasi masalah dari laporan kerentanan',
          jira: 'Buat tiket untuk insiden kritis',
          aws: 'Pantau log dan metrik infrastruktur',
          pagerduty: 'Picu insiden untuk tim yang bertugas'
        }
      },
      api: {
        title: 'Kunci API & Token Akses',
        generate: 'Buat Kunci API Baru',
        revoke: 'Cabut Kunci',
        copy: 'Salin Kunci',
        active: 'Aktif',
        created: 'Dibuat',
        lastUsed: 'Terakhir digunakan',
        justNow: 'Baru saja',
        never: 'Tidak pernah'
      },
      toasts: {
        testingConnection: 'Menguji koneksi...',
        connectionVerified: 'Koneksi berhasil diverifikasi!',
        apiKeyCopied: 'Kunci API disalin ke papan klip',
        avatarUpdated: 'Avatar berhasil diperbarui',
        settingsSaved: 'Pengaturan berhasil disimpan',
        apiKeyGenerated: 'Kunci API baru dibuat',
        apiKeyRevoked: 'Kunci API dicabut',
        connected: 'terhubung',
        disconnected: 'terputus',
        twoFactorEnabled: '2FA Diaktifkan',
        twoFactorDisabled: '2FA Dinonaktifkan'
      }
    }
  }
};
