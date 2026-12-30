'use client';

import React from 'react';
import { Edit2, Save, X } from 'lucide-react';
import { useProfileActions } from '../../action/actionUser';

export function ProfileForm() {
  const {
    formData,
    isEditing,
    setIsEditing,
    isSaving,
    handleChange,
    handleSubmit,
    handleCancel,
  } = useProfileActions();

  if (!formData) {
    return null;
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">Personal Information</h2>
        {!isEditing && (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition cursor-pointer"
          >
            <Edit2 className="w-4 h-4" />
            <span>Edit Profile</span>
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            Username
          </label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            disabled={!isEditing}
            placeholder="Username"
            required
            className={`w-full px-4 py-3 rounded-xl text-sm transition outline-none ${
              isEditing
                ? 'bg-white border border-indigo-400 ring-2 ring-indigo-100 text-gray-900'
                : 'bg-gray-100/80 border border-transparent text-gray-600 cursor-default'
            }`}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            disabled={!isEditing}
            placeholder="Example@example.com"
            required
            className={`w-full px-4 py-3 rounded-xl text-sm transition outline-none ${
              isEditing
                ? 'bg-white border border-indigo-400 ring-2 ring-indigo-100 text-gray-900'
                : 'bg-gray-100/80 border border-transparent text-gray-600 cursor-default'
            }`}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            Phone Number
          </label>
          <div className="flex items-center gap-2" dir="ltr">
            <span className="px-4 py-3 rounded-xl bg-gray-100/80 text-gray-600 text-sm font-medium select-none">
              +962
            </span>
            <input
              type="tel"
              name="phone"
              value={formData.phone ?? ''}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="790000000"
              className={`w-full px-4 py-3 rounded-xl text-sm transition outline-none ${
                isEditing
                  ? 'bg-white border border-indigo-400 ring-2 ring-indigo-100 text-gray-900'
                  : 'bg-gray-100/80 border border-transparent text-gray-600 cursor-default'
              }`}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Account Role
            </label>
            <input
              type="text"
              value={formData.role}
              disabled
              className="w-full px-4 py-3 rounded-xl text-sm bg-gray-100/80 border border-transparent text-gray-500 cursor-default"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Member Since
            </label>
            <input
              type="text"
              value={
                formData.created_at
                  ? new Date(formData.created_at).toLocaleDateString('en-US')
                  : ''
              }
              disabled
              className="w-full px-4 py-3 rounded-xl text-sm bg-gray-100/80 border border-transparent text-gray-500 cursor-default"
            />
          </div>
        </div>

        {isEditing && (
          <div className="pt-4 flex items-center gap-3">
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-300 text-white text-sm font-semibold shadow-sm transition cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
            </button>

            <button
              type="button"
              onClick={handleCancel}
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium transition cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>Cancel</span>
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
