import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { useTheme } from '@mui/material/styles';
import {
  DocumentTitle,
  PageContainer,
  SectionTitle,
  TreeNode,
} from '../../components/storybookDocumentation';

export default {
  title: 'Style/Colors',
  parameters: {
    layout: 'padded',
  },
};

/** 팔레트 스케일 컴포넌트 - 큰 블록 형태. mainShade는 테두리로 기준 단계를 표시 */
const PaletteScale = ({ name, colorObj, description, mainShade }) => {
  const theme = useTheme();
  return (
  <Box sx={ { mb: 6 } }>
    <Typography variant="h6" sx={ { fontWeight: 600, mb: 0.5 } }>{ name }</Typography>
    <Typography variant="body2" color="text.secondary" sx={ { mb: 2 } }>{ description }</Typography>
    <Box sx={ { display: 'flex', flexWrap: 'wrap', gap: 1 } }>
      { [50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((shade) => (
        <Box
          key={ shade }
          sx={ {
            width: 80,
            height: 80,
            backgroundColor: colorObj[shade],
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 1,
            color: theme.palette.getContrastText(colorObj[shade]),
            outline: shade === mainShade ? '2px solid' : 'none',
            outlineColor: 'text.primary',
            outlineOffset: 2,
          } }
        >
          <Typography variant="caption" sx={ { color: 'inherit', fontSize: 12, fontWeight: 700 } }>
            { shade === mainShade ? `${shade} main` : shade }
          </Typography>
          <Typography variant="caption" sx={ { color: 'inherit', opacity: 0.75, fontSize: 10, fontFamily: 'monospace' } }>
            { colorObj[shade] }
          </Typography>
        </Box>
      )) }
    </Box>
  </Box>
  );
};

/** 시멘틱 토큰 블록 컴포넌트 */
const SemanticColorBlock = ({ name, colorObj, description }) => {
  const shades = ['light', 'main', 'dark'];
  return (
    <Box sx={ { mb: 6 } }>
      <Typography variant="h6" sx={ { fontWeight: 600, mb: 0.5 } }>{ name }</Typography>
      <Typography variant="body2" color="text.secondary" sx={ { mb: 2 } }>{ description }</Typography>
      <Box sx={ { display: 'flex', flexWrap: 'wrap', gap: 1 } }>
        { shades.map((shade) => {
          const color = colorObj[shade];
          const isLight = shade === 'light';
          return (
            <Box
              key={ shade }
              sx={ {
                width: 120,
                height: 80,
                backgroundColor: color,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 1,
                border: isLight ? '1px solid rgba(0,0,0,0.1)' : 'none',
              } }
            >
              <Typography
                variant="caption"
                sx={ {
                  color: isLight ? 'rgba(0,0,0,0.7)' : 'white',
                  fontSize: 12,
                  fontWeight: 700,
                } }
              >
                { shade }
              </Typography>
              <Typography
                variant="caption"
                sx={ {
                  color: isLight ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.7)',
                  fontSize: 10,
                  fontFamily: 'monospace',
                } }
              >
                { color }
              </Typography>
            </Box>
          );
        }) }
      </Box>
    </Box>
  );
};

/** 단일 색상 블록 컴포넌트 */
const SingleColorBlock = ({ name, color, hasBorder = false, isDarkText = hasBorder }) => (
  <Box
    sx={ {
      width: 120,
      height: 80,
      backgroundColor: color,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 1,
      border: hasBorder ? '1px solid rgba(0,0,0,0.1)' : 'none',
    } }
  >
    <Typography
      variant="caption"
      sx={ {
        color: isDarkText ? 'rgba(0,0,0,0.7)' : 'white',
        fontSize: 12,
        fontWeight: 700,
      } }
    >
      { name }
    </Typography>
    <Typography
      variant="caption"
      sx={ {
        color: isDarkText ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.7)',
        fontSize: 10,
        fontFamily: 'monospace',
      } }
    >
      { color }
    </Typography>
  </Box>
);

/** Docs - 색상 시스템 문서 (첫 번째 스토리) */
export const Docs = {
  render: () => {
    const theme = useTheme();

    // 토큰 구조 (트리 뷰용)
    const tokenStructure = {
      palette: {
        primary: theme.palette.primary,
        secondary: theme.palette.secondary,
        error: theme.palette.error,
        warning: theme.palette.warning,
        success: theme.palette.success,
        info: theme.palette.info,
        text: theme.palette.text,
        background: theme.palette.background,
        divider: theme.palette.divider,
        resort: theme.palette.resort,
      },
    };

    // 토큰 값 (테이블용)
    const tokenValues = [
      { token: 'primary.main', value: theme.palette.primary.main, description: 'Key Black: 주요 버튼, 강조 숫자' },
      { token: 'primary.light', value: theme.palette.primary.light, description: 'hover 상태, 배경 강조' },
      { token: 'primary.dark', value: theme.palette.primary.dark, description: 'active 상태, 텍스트 강조' },
      { token: 'secondary.main', value: theme.palette.secondary.main, description: 'Panel Teal: 사진 위 어두운 면' },
      { token: 'error.main', value: theme.palette.error.main, description: 'Alert Red: 경고, 일요일, 확인 필요' },
      { token: 'warning.main', value: theme.palette.warning.main, description: '주의, 경고' },
      { token: 'success.main', value: theme.palette.success.main, description: '성공, 완료, 활성' },
      { token: 'info.main', value: theme.palette.info.main, description: 'Free Blue: 무료 취소, 토요일' },
      { token: 'text.primary', value: theme.palette.text.primary, description: 'Ink: 본문 글자' },
      { token: 'text.secondary', value: theme.palette.text.secondary, description: 'Sub Gray: 보조 글자, 캡션' },
      { token: 'text.disabled', value: theme.palette.text.disabled, description: 'Muted Gray: 비활성 글자에만' },
      { token: 'background.default', value: theme.palette.background.default, description: '페이지 배경' },
      { token: 'background.paper', value: theme.palette.background.paper, description: '카드, 모달 배경' },
      { token: 'divider', value: theme.palette.divider, description: 'Line: 구분선, 보더' },
      { token: 'resort.nb.main', value: theme.palette.resort.nb.main, description: 'Nine Bridges Green: 나인브릿지 표시' },
      { token: 'resort.sv.main', value: theme.palette.resort.sv.main, description: 'Starville Sand: 스타빌 표시 (면으로만)' },
      { token: 'resort.hm.main', value: theme.palette.resort.hm.main, description: 'Hamlet Brown: 해슬리 햄릿 표시' },
    ];

    return (
      <>
        <DocumentTitle
          title="Color System"
          status="Available"
          note="Color palette and semantic color tokens"
          brandName="Design System"
          systemName="Starter Kit"
          version="1.0"
        />
        <PageContainer>
          {/* 제목 + 1줄 개요 */}
          <Typography variant="h4" sx={ { fontWeight: 700, mb: 1 } }>
            Color System
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={ { mb: 4 } }>
            프로젝트에서 사용하는 색상 팔레트와 시멘틱 컬러 토큰입니다.
          </Typography>

          {/* 토큰 구조 (트리 뷰) */}
          <SectionTitle title="토큰 구조" description="theme.palette 계층 구조" />
          <Box sx={ { p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 1, mb: 4 } }>
            { Object.entries(tokenStructure).map(([key, value]) => (
              <TreeNode key={ key } keyName={ key } value={ value } defaultOpen />
            )) }
          </Box>

          {/* 토큰 값 (테이블) */}
          <SectionTitle title="토큰 값" description="주요 색상 토큰의 실제 값" />
          <TableContainer sx={ { mb: 4 } }>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={ { fontWeight: 600 } }>Token</TableCell>
                  <TableCell sx={ { fontWeight: 600 } }>Value</TableCell>
                  <TableCell sx={ { fontWeight: 600 } }>Preview</TableCell>
                  <TableCell sx={ { fontWeight: 600 } }>설명</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                { tokenValues.map((row) => (
                  <TableRow key={ row.token }>
                    <TableCell sx={ { fontFamily: 'monospace', fontSize: 13 } }>{ row.token }</TableCell>
                    <TableCell sx={ { fontFamily: 'monospace', fontSize: 13 } }>{ row.value }</TableCell>
                    <TableCell>
                      <Box
                        sx={ {
                          width: 24,
                          height: 24,
                          backgroundColor: row.value,
                          border: '1px solid',
                          borderColor: 'divider',
                          borderRadius: '4px',
                        } }
                      />
                    </TableCell>
                    <TableCell sx={ { color: 'text.secondary', fontSize: 13 } }>{ row.description }</TableCell>
                  </TableRow>
                )) }
              </TableBody>
            </Table>
          </TableContainer>

          {/* 사용 예시 */}
          <SectionTitle title="사용 예시" description="MUI sx prop에서의 색상 토큰 활용" />
          <Box
            component="pre"
            sx={ {
              backgroundColor: 'grey.100',
              p: 2,
              fontSize: 12,
              fontFamily: 'monospace',
              overflow: 'auto',
              borderRadius: 1,
              mb: 4,
            } }
          >
{ `// 배경색 적용
<Box sx={{ backgroundColor: 'primary.main' }} />
<Box sx={{ backgroundColor: 'background.paper' }} />

// 텍스트 색상
<Typography sx={{ color: 'text.primary' }}>주요 텍스트</Typography>
<Typography sx={{ color: 'text.secondary' }}>보조 텍스트</Typography>

// 보더 색상
<Box sx={{ border: '1px solid', borderColor: 'divider' }} />

// 상태별 색상
<Button color="primary">Primary</Button>
<Button color="error">Error</Button>

// hover 상태
<Box sx={{
  backgroundColor: 'primary.main',
  '&:hover': { backgroundColor: 'primary.dark' }
}} />` }
          </Box>

          {/* Vibe Coding Prompt */}
          <SectionTitle
            title="Vibe Coding Prompt"
            description="AI 코딩 도구에서 활용할 수 있는 프롬프트 예시"
          />
          <Box
            component="pre"
            sx={ {
              backgroundColor: 'grey.900',
              color: 'grey.100',
              p: 2,
              fontSize: 12,
              fontFamily: 'monospace',
              overflow: 'auto',
              borderRadius: 1,
            } }
          >
{ `/* 색상 토큰 활용 프롬프트 예시 */

"primary.main (${theme.palette.primary.main})을 사용해서 CTA 버튼을 만들어줘.
hover 시 primary.dark로 변경되도록 해줘."

"text.primary와 text.secondary를 사용해서
카드 컴포넌트의 제목과 설명 텍스트 색상을 구분해줘."

"background.paper 배경에 primary.main 보더를 가진
선택된 상태의 카드를 만들어줘."

"error.main 색상으로 삭제 버튼을 만들고,
hover 시 error.dark로 어두워지게 해줘."` }
          </Box>
        </PageContainer>
      </>
    );
  },
};

/** 1. Color Palette 본문: Grey와 리조트 3색 단계 */
const PalettePage = () => {
    const theme = useTheme();
    const { grey, resort } = theme.palette;

    // 흰 배경 위 글자로 쓸 수 있는 최소 단계 (4.5:1 이상, 03 3.4절)
    const scaleGuide = [
      { name: 'grey', main: '900 (Key Black)', textMin: '500' },
      { name: 'resort.nb', main: '700', textMin: '600' },
      { name: 'resort.sv', main: '400', textMin: '500' },
      { name: 'resort.hm', main: '800', textMin: '500' },
    ];

    return (
      <>
        <DocumentTitle
          title="Color Palette"
          status="Available"
          note="Primitive color scales (provisional)"
          brandName="Design System"
          systemName="Starter Kit"
          version="1.0"
        />
        <PageContainer>
          <Typography variant="h4" sx={ { fontWeight: 700, mb: 1 } }>
            Color Palette (원시 색상)
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={ { mb: 4 } }>
            역할 색(Semantic)이 참조하는 단계값입니다. 같은 번호는 리조트와 상관없이 명도가 같습니다. 값은 잠정입니다.
          </Typography>

          <Divider sx={ { mb: 4 } } />

          <PaletteScale name="Grey" colorObj={ grey } description="글자, 구분선, 옅은 면. Key Black(900), Ink(800), Sub Gray(600), Muted Gray(400), Line(100)" />
          <PaletteScale name="Nine Bridges (resort.nb)" colorObj={ resort.nb } mainShade={ 700 } description="나인브릿지 표시. 기준 700" />
          <PaletteScale name="Starville (resort.sv)" colorObj={ resort.sv } mainShade={ 400 } description="스타빌 표시. 기준 400은 면으로만, 글자색은 600" />
          <PaletteScale name="Hamlet (resort.hm)" colorObj={ resort.hm } mainShade={ 800 } description="해슬리 햄릿 표시. 기준 800" />

          <SectionTitle title="단계 가이드" description="기준 단계는 원래 색의 명도에 가장 가까운 단계입니다. 컴포넌트는 번호 대신 main으로 부릅니다." />

          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={ { fontWeight: 600 } }>스케일</TableCell>
                  <TableCell sx={ { fontWeight: 600 } }>기준 단계 (main)</TableCell>
                  <TableCell sx={ { fontWeight: 600 } }>흰 배경 글자 가능</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                { scaleGuide.map((row) => (
                  <TableRow key={ row.name }>
                    <TableCell sx={ { fontFamily: 'monospace', fontSize: 13 } }>{ row.name }</TableCell>
                    <TableCell>{ row.main }</TableCell>
                    <TableCell>{ row.textMin } 이상</TableCell>
                  </TableRow>
                )) }
              </TableBody>
            </Table>
          </TableContainer>
        </PageContainer>
      </>
    );
};

/** 1. Color Palette - 원시 색상 (03 3.4절 Primitive) */
export const Palette = {
  name: '1. Color Palette',
  render: () => <PalettePage />,
};

/** 2. Semantic Tokens - 역할별 색상 */
export const SemanticTokens = {
  name: '2. Semantic Tokens',
  render: () => {
    const theme = useTheme();
    return (
      <>
        <DocumentTitle
          title="Semantic Tokens"
          status="Available"
          note="Role-based semantic colors"
          brandName="Design System"
          systemName="Starter Kit"
          version="1.0"
        />
        <PageContainer>
          <Typography variant="h4" sx={ { fontWeight: 700, mb: 1 } }>
            Semantic Tokens (역할별 색상)
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={ { mb: 4 } }>
            색상에 의미와 역할을 부여한 토큰입니다. 컴포넌트에서 이 토큰을 참조합니다.
          </Typography>

          <SectionTitle title="브랜드 색상" />

          <SemanticColorBlock
            name="Primary"
            colorObj={ theme.palette.primary }
            description="Key Black: 주요 버튼, 강조 숫자"
          />
          <SemanticColorBlock
            name="Secondary"
            colorObj={ theme.palette.secondary }
            description="Panel Teal: 사진 위 글자가 놓이는 어두운 면"
          />

          <SectionTitle
            title="상태 색상 (Feedback Colors)"
            description="사용자에게 시스템 상태를 전달하는 색상입니다."
          />

          <SemanticColorBlock
            name="Error"
            colorObj={ theme.palette.error }
            description="Alert Red: 경고, 일요일, 확인 필요"
          />
          <SemanticColorBlock
            name="Warning"
            colorObj={ theme.palette.warning }
            description="주의, 경고"
          />
          <SemanticColorBlock
            name="Success"
            colorObj={ theme.palette.success }
            description="성공, 완료, 활성"
          />
          <SemanticColorBlock
            name="Info"
            colorObj={ theme.palette.info }
            description="Free Blue: 무료 취소, 토요일"
          />

          <SectionTitle
            title="리조트 악센트"
            description="리조트 라벨, 필터 선택 표시, 카드의 리조트 표식에만 씁니다. 리조트 이름을 늘 함께 둡니다."
          />

          <Box sx={ { display: 'flex', flexWrap: 'wrap', gap: 1, mb: 6 } }>
            <SingleColorBlock name="resort.nb.main" color={ theme.palette.resort.nb.main } />
            <SingleColorBlock name="resort.sv.main" color={ theme.palette.resort.sv.main } isDarkText />
            <SingleColorBlock name="resort.hm.main" color={ theme.palette.resort.hm.main } />
          </Box>

          <SectionTitle title="텍스트 및 배경 색상" />

          <Box sx={ { mb: 6 } }>
            <Typography variant="h6" sx={ { fontWeight: 600, mb: 0.5 } }>Text</Typography>
            <Typography variant="body2" color="text.secondary" sx={ { mb: 2 } }>텍스트 색상</Typography>
            <Box sx={ { display: 'flex', flexWrap: 'wrap', gap: 1 } }>
              <SingleColorBlock name="primary" color={ theme.palette.text.primary } />
              <SingleColorBlock name="secondary" color={ theme.palette.text.secondary } />
              <SingleColorBlock name="disabled" color={ theme.palette.text.disabled } />
            </Box>
          </Box>

          <Box sx={ { mb: 6 } }>
            <Typography variant="h6" sx={ { fontWeight: 600, mb: 0.5 } }>Background</Typography>
            <Typography variant="body2" color="text.secondary" sx={ { mb: 2 } }>배경 색상</Typography>
            <Box sx={ { display: 'flex', flexWrap: 'wrap', gap: 1 } }>
              <SingleColorBlock name="default" color={ theme.palette.background.default } hasBorder />
              <SingleColorBlock name="paper" color={ theme.palette.background.paper } hasBorder />
            </Box>
          </Box>
        </PageContainer>
      </>
    );
  },
};

/** 3. Usage - 컴포넌트에서의 활용 */
export const Usage = {
  name: '3. Usage',
  render: () => (
    <>
      <DocumentTitle
        title="Color Usage"
        status="Available"
        note="Color application in components"
        brandName="Design System"
        systemName="Starter Kit"
        version="1.0"
      />
      <PageContainer>
        <Typography variant="h4" sx={ { fontWeight: 700, mb: 1 } }>
          컴포넌트 적용 예시
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={ { mb: 4 } }>
          Semantic Token이 실제 컴포넌트에 어떻게 적용되는지 확인합니다.
        </Typography>

        <SectionTitle
          title="Button 컴포넌트"
          description="Button의 color prop에 Semantic Token 이름을 전달하면 해당 색상이 적용됩니다."
        />

        <Box
          component="pre"
          sx={ {
            backgroundColor: '#f5f5f5',
            p: 2,
            fontSize: 12,
            fontFamily: 'monospace',
            overflow: 'auto',
            mb: 4,
          } }
        >
{ `<Button variant="contained" color="primary">Primary</Button>
<Button variant="contained" color="error">Error</Button>
<Button variant="contained" color="success">Success</Button>` }
        </Box>

        <SectionTitle
          title="sx prop으로 직접 사용"
          description="sx prop에서 theme 값을 직접 참조할 수 있습니다."
        />

        <Box
          component="pre"
          sx={ {
            backgroundColor: '#f5f5f5',
            p: 2,
            fontSize: 12,
            fontFamily: 'monospace',
            overflow: 'auto',
          } }
        >
{ `// 문자열로 참조 (권장)
<Box sx={{ backgroundColor: 'primary.main' }} />
<Box sx={{ color: 'text.secondary' }} />
<Box sx={{ borderColor: 'divider' }} />

// 함수로 참조 (복잡한 계산 필요시)
<Box sx={{ backgroundColor: (theme) => theme.palette.primary.light }} />` }
        </Box>
      </PageContainer>
    </>
  ),
};
