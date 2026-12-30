'use client';

import React, { useState, useEffect, useContext } from 'react';
import { User } from '@/shared';
import { useUserStore } from '@/shared/store/user-store';
import { updateUser } from '../api/profileApi';
import { profileSchema } from '../zod/validation';
import { AppContext } from '@/shared/providers/context';

export function useProfileActions() {
  const ctx = useContext(AppContext);
  const user = useUserStore((state) => state.user);
  const updateStoredUser = useUserStore((state) => state.updateUser);

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState<User | null>(user);

  useEffect(() => {
    setFormData(user);
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => (prev ? { ...prev, [name]: value } : null));
  };

  const handleCancel = () => {
    setFormData(user);
    setIsEditing(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData) return;

    const validation = profileSchema.safeParse(formData);

    if (!validation.success) {
      const firstError = validation.error.issues[0]?.message || 'Invalid input';
      ctx?.showAlert('warning', firstError);
      return;
    }

    try {
      setIsSaving(true);
      const response = await updateUser(formData);
      updateStoredUser(response.data);
      ctx?.showAlert('success', 'Profile updated successfully');
      setIsEditing(false);
    } catch {
      ctx?.showAlert('error', 'Failed to save changes');
    } finally {
      setIsSaving(false);
    }
  };

 

  return {
    user,
    formData,
    isEditing,
    setIsEditing,
    isSaving,
    handleChange,
    handleSubmit,
    handleCancel
  };
}
