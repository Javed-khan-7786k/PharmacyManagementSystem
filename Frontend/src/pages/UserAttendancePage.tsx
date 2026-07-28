import React from 'react';
import { GenericTablePage } from '../components/common/GenericTablePage';
import type { Column } from '../components/common/GenericTablePage';
import { getPhotoUrl, handleImageError } from '../Utils/image';

export interface UserItem {
  id: number;
  photo: string;
  name: string;
  email: string;
  role: string;
}

const MOCK_USERS: UserItem[] = [
  { id: 1, photo: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop", name: "User 1", email: "user1@rhyta.com", role: "Moderator" },
  { id: 2, photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop", name: "User 2", email: "user2@example.com", role: "Receptionist" },
  { id: 3, photo: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&h=100&fit=crop", name: "User 3", email: "user3@example.com", role: "Librarian" },
  { id: 4, photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop", name: "User 4", email: "user4@example.com", role: "Accountant" },
  { id: 5, photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop", name: "Nazmus Sakib", email: "sakibb@gmail.com", role: "Accountant" }
];

const columns: Column<UserItem>[] = [
  { key: 'id', label: '#' },
  {
    key: 'photo',
    label: 'Photo',
    sortable: false,
    render: (item) => (
      <img
        src={getPhotoUrl(item.photo)}
        onError={handleImageError}
        alt={item.name}
        className="w-[36px] h-[36px] rounded-full object-cover border border-[#e1e1e1] shadow-sm"
      />
    ),
  },
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
  { key: 'action', label: 'Action', sortable: false },
];

export const UserAttendancePage: React.FC = () => {
  const filterFn = (item: UserItem, searchTerm: string) => {
    return (
      searchTerm === '' ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.role.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  return (
    <GenericTablePage<UserItem>
      titleKey="User Attendance"
      iconName="fa-user-secret"
      columns={columns}
      initialData={MOCK_USERS}
      filterFn={filterFn}
      showClassFilter={false}
    />
  );
};
