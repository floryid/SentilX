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
        role: 'Role'
      },
      notifications: {
        title: 'Notification Preferences',
        securityAlerts: 'Critical Security Alerts',
        systemHealth: 'System Health Reports',
        newDevice: 'New Device Detected',
        weeklySummaries: 'Weekly Summaries',
        emailDigest: 'Email Digest'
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
        needMore: 'Need more integrations?',
        browseMarketplace: 'Browse Marketplace'
      },
      api: {
        title: 'API Keys & Access Tokens',
        generate: 'Generate New API Key',
        revoke: 'Revoke Key',
        copy: 'Copy Key',
        active: 'Active',
        created: 'Created',
        lastUsed: 'Last used'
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
        role: 'Rol'
      },
      notifications: {
        title: 'Preferencias de Notificación',
        securityAlerts: 'Alertas de Seguridad Críticas',
        systemHealth: 'Informes de Salud del Sistema',
        newDevice: 'Nuevo Dispositivo Detectado',
        weeklySummaries: 'Resúmenes Semanales',
        emailDigest: 'Resumen por Correo'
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
        needMore: '¿Necesitas más integraciones?',
        browseMarketplace: 'Explorar Mercado'
      },
      api: {
        title: 'Claves API y Tokens de Acceso',
        generate: 'Generar Nueva Clave API',
        revoke: 'Revocar Clave',
        copy: 'Copiar Clave',
        active: 'Activo',
        created: 'Creado',
        lastUsed: 'Último uso'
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
        role: 'Peran'
      },
      notifications: {
        title: 'Preferensi Notifikasi',
        securityAlerts: 'Peringatan Keamanan Kritis',
        systemHealth: 'Laporan Kesehatan Sistem',
        newDevice: 'Perangkat Baru Terdeteksi',
        weeklySummaries: 'Ringkasan Mingguan',
        emailDigest: 'Intisari Email'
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
        needMore: 'Butuh lebih banyak integrasi?',
        browseMarketplace: 'Jelajahi Marketplace'
      },
      api: {
        title: 'Kunci API & Token Akses',
        generate: 'Buat Kunci API Baru',
        revoke: 'Cabut Kunci',
        copy: 'Salin Kunci',
        active: 'Aktif',
        created: 'Dibuat',
        lastUsed: 'Terakhir digunakan'
      }
    }
  }
};
