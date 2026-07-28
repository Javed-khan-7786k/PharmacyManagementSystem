import React from 'react';
import { GenericTablePage } from '../components/common/GenericTablePage';
import type { Column } from '../components/common/GenericTablePage';
import { getPhotoUrl, handleImageError } from '../Utils/image';

export interface TeacherAttendance {
  id: number;
  photo: string;
  name: string;
  email: string;
}

const MOCK_TEACHER_ATTENDANCE: TeacherAttendance[] = [
  { id: 1, photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop", name: "Ali Shohag", email: "teacher000@gmail.com" },
  { id: 2, photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop", name: "Alisha Henry", email: "alishaHenry@dayrep.com" },
  { id: 3, photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop", name: "Archie Webb", email: "archieWebb@dayrep.com" },
  { id: 4, photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop", name: "Cooper Donin", email: "teacher12@example.com" },
  { id: 5, photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop", name: "Georgina Hayward", email: "georginaHayward@rhyta.com" },
  { id: 6, photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop", name: "John Kobir", email: "johnkobir23@gmail.com" },
  { id: 7, photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop", name: "Jordan Mitchell", email: "jordanMitchell@teleworm.us" },
  { id: 8, photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop", name: "Katie Walsh", email: "katieWalsh@teleworm.us" },
  { id: 9, photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop", name: "Maisie Pollard", email: "maisiePollard@rhyta.com" }
];

const columns: Column<TeacherAttendance>[] = [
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
  { key: 'action', label: 'Action', sortable: false },
];

export const TeacherAttendancePage: React.FC = () => {
  const filterFn = (item: TeacherAttendance, searchTerm: string) => {
    return (
      searchTerm === '' ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  return (
    <GenericTablePage<TeacherAttendance>
      titleKey="Teacher Attendance"
      iconName="fa-user-secret"
      columns={columns}
      initialData={MOCK_TEACHER_ATTENDANCE}
      filterFn={filterFn}
      showClassFilter={false}
    />
  );
};
