import { IconButton, IconButtonProps, Link } from '@chakra-ui/react';
import { RefAttributes } from 'react';

export type PaginationLinkProps = { href: string } & IconButtonProps & RefAttributes<HTMLButtonElement>;

export default function PaginationLink({ href, children, ...props }: PaginationLinkProps) {
  return (
    <IconButton {...props}>
      {props.disabled ? (
        children
      ) : (
        <Link href={href} style={{ width: '100%', height: '100%', display: 'grid', placeContent: 'center' }}>
          {children}
        </Link>
      )}
    </IconButton>
  );
}
