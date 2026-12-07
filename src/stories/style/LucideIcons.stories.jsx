import * as Lucide from 'lucide-react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import {
  DocumentTitle,
  PageContainer,
  SectionTitle,
} from '../../components/storybookDocumentation';

/** 리조트 예약 화면에서 자주 쓸 아이콘 (그룹별) */
const ICON_GROUPS = [
  {
    title: '예약',
    icons: ['Calendar', 'CalendarCheck', 'BedDouble', 'Users', 'Clock', 'Ticket', 'Wallet'],
  },
  {
    title: '시설',
    icons: ['Utensils', 'Coffee', 'Waves', 'Bath', 'Wifi', 'Car', 'MapPin'],
  },
  {
    title: '내비게이션',
    icons: ['House', 'Menu', 'Search', 'ChevronLeft', 'ChevronRight', 'X', 'User'],
  },
  {
    title: '상태·동작',
    icons: ['Check', 'Info', 'CircleAlert', 'Bell', 'Heart', 'Share2', 'Copy', 'Phone', 'SlidersHorizontal'],
  },
];

/**
 * IconTile 컴포넌트
 *
 * Props:
 * @param {string} name - lucide-react 아이콘 이름 (PascalCase) [Required]
 *
 * Example usage:
 * <IconTile name="CalendarCheck" />
 */
const IconTile = ({ name }) => {
  const Icon = Lucide[name];
  return (
    <Box
      sx={ {
        width: 104,
        height: 88,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 1,
        border: '1px solid',
        borderColor: 'divider',
        color: 'text.primary',
      } }
    >
      { Icon ? <Icon /> : null }
      <Typography variant="caption" color="text.secondary" sx={ { fontFamily: 'monospace' } }>
        { name }
      </Typography>
    </Box>
  );
};

export default {
  title: 'Style/Lucide Icons',
  parameters: {
    layout: 'padded',
  },
};

/** Docs - Lucide 아이콘 사용 기준과 목록 */
export const Docs = {
  render: () => (
    <>
      <DocumentTitle
        title="Lucide Icons"
        status="Available"
        note="Project icon set (lucide-react)"
        brandName="Design System"
        systemName="Starter Kit"
        version="1.0"
      />
      <PageContainer>
        <Typography variant="h4" sx={ { fontWeight: 700, mb: 1 } }>
          Lucide Icons
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={ { mb: 4 } }>
          새로 만드는 컴포넌트의 아이콘 세트입니다. 기본값(24px, 선 2)을 쓰고 색은 글자색을 따릅니다.
        </Typography>

        { ICON_GROUPS.map((group) => (
          <Box key={ group.title } sx={ { mb: 4 } }>
            <SectionTitle title={ group.title } />
            <Box sx={ { display: 'flex', flexWrap: 'wrap', gap: 1 } }>
              { group.icons.map((name) => <IconTile key={ name } name={ name } />) }
            </Box>
          </Box>
        )) }

        <SectionTitle title="색 적용" description="부모의 color를 물려받습니다. 아이콘에 색을 직접 쓰지 않습니다." />
        <Box sx={ { display: 'flex', gap: 3, mb: 4 } }>
          <Box sx={ { display: 'flex', alignItems: 'center', gap: 1, color: 'text.primary' } }>
            <Lucide.BedDouble /> <Typography>text.primary</Typography>
          </Box>
          <Box sx={ { display: 'flex', alignItems: 'center', gap: 1, color: 'info.main' } }>
            <Lucide.Check /> <Typography color="inherit">무료 취소</Typography>
          </Box>
          <Box sx={ { display: 'flex', alignItems: 'center', gap: 1, color: 'error.main' } }>
            <Lucide.CircleAlert /> <Typography color="inherit">확인 필요</Typography>
          </Box>
        </Box>

        <SectionTitle title="사용 예시" />
        <Box
          component="pre"
          sx={ { backgroundColor: 'grey.50', p: 2, fontSize: 12, fontFamily: 'monospace', overflow: 'auto' } }
        >
{ `import { CalendarCheck } from 'lucide-react';

<Box sx={{ color: 'text.secondary' }}>
  <CalendarCheck />
</Box>` }
        </Box>
      </PageContainer>
    </>
  ),
};

/** Playground - 이름·크기·선 굵기 조절 */
export const Playground = {
  args: {
    name: 'CalendarCheck',
    size: 24,
    strokeWidth: 2,
  },
  argTypes: {
    name: {
      control: 'select',
      options: ICON_GROUPS.flatMap((group) => group.icons),
    },
    size: { control: { type: 'number', min: 12, max: 96, step: 4 } },
    strokeWidth: { control: { type: 'number', min: 1, max: 3, step: 0.25 } },
  },
  render: ({ name, size, strokeWidth }) => {
    const Icon = Lucide[name];
    return (
      <Box sx={ { color: 'text.primary' } }>
        { Icon ? <Icon size={ size } strokeWidth={ strokeWidth } /> : null }
      </Box>
    );
  },
};
