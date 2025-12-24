import { db } from './firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export interface AuditLog {
    id?: string;
    action: string;
    details: string;
    userEmail: string;
    timestamp: any;
    metadata?: any;
    previousData?: any;
}

export async function logAdminAction(
    userEmail: string,
    action: string,
    details: string,
    metadata: any = {},
    previousData: any = null
) {
    try {
        await addDoc(collection(db, 'audit_logs'), {
            timestamp: serverTimestamp(),
            userEmail,
            action,
            details,
            metadata,
            previousData
        });
    } catch (error) {
        console.error('Error logging admin action:', error);
        // We generally don't want to block the user if logging fails, 
        // but we should log the error.
    }
}
