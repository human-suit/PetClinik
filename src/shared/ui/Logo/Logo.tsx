import { logo, logoBlack } from '@shared/assets';

interface LogoProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  w?: string | number;
  h?: string | number;
  themeClass?: string;
}

const Logo = ({ w, h, themeClass, ...props }: LogoProps) => {
  return (
    <>
      <img
        width={w}
        height={h}
        src={logo}
        alt='SweetPet'
        style={{ display: themeClass === 'dark' ? 'none' : 'block' }}
        {...props}
      />
      <img
        width={w}
        height={h}
        src={logoBlack}
        alt='SweetPet'
        style={{ display: themeClass === 'dark' ? 'block' : 'none' }}
        {...props}
      />
    </>
  );
};
export default Logo;
