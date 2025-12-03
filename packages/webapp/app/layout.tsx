import { FC, ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const Layout: FC<Props> = ({ children }) => {
  return (
    <html lang="fr" translate="no">
      <body id="root">{children}</body>
    </html>
  );
};

export default Layout;
