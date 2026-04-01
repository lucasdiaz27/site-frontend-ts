'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import styles from './dashboard.module.css';

export default function DashboardPage() {
    const { user, isAuthenticated, isLoading, logout } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/login');
        }
    }, [isLoading, isAuthenticated, router]);

    if (isLoading) {
        return (
            <div className={styles.loading}>
                <div className={styles.spinner} />
            </div>
        );
    }

    if (!user) return null;

    const handleLogout = async () => {
        await logout();
        router.push('/login');
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1 className={styles.logo}>Sistema de Gestión</h1>
                    <div className={styles.userInfo}>
                        <span className={styles.userEmail}>{user.email}</span>
                        <span className={styles.userRole}>{user.rol}</span>
                        <button onClick={handleLogout} className={styles.logoutBtn}>
                            Cerrar sesión
                        </button>
                    </div>
                </div>
            </header>

            <main className={styles.main}>
                <h2 className={styles.welcome}>
                    Bienvenido, <span>{user.email}</span>
                </h2>

                <div className={styles.grid}>
                    <div className={styles.card}>
                        <div className={styles.cardIcon}>📋</div>
                        <h3>Expedientes</h3>
                        <p>Gestionar expedientes del sistema</p>
                    </div>

                    <div className={styles.card}>
                        <div className={styles.cardIcon}>📢</div>
                        <h3>Denuncias</h3>
                        <p>Ver y gestionar denuncias</p>
                    </div>

                    <div className={styles.card}>
                        <div className={styles.cardIcon}>📄</div>
                        <h3>Documentos</h3>
                        <p>Órdenes y documentos</p>
                    </div>

                    {user.rol === 'ADMIN' && (
                        <div className={styles.card}>
                            <div className={styles.cardIcon}>🔐</div>
                            <h3>Auditoría</h3>
                            <p>Logs del sistema (solo ADMIN)</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
