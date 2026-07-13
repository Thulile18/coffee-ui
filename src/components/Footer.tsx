import './Footer.css';

interface LinkColumn {
  title: string;
  links: string[];
}

const COLUMNS: LinkColumn[] = [
  { title: 'Products', links: ['Shoes'] },
  { title: 'Category', links: ['Men', 'New In', 'Weekly Pick'] },
  {
    title: 'Company Info',
    links: ['About us', 'Contact us', 'Payment Options', 'Track Order', 'Support', 'Vouchers', 'Size Charts'],
  },
];

const SOCIALS = [
  {
    name: 'Instagram',
    path: 'M12 2.2c2.7 0 3 0 4.1.06 1.1.05 1.8.22 2.4.46.6.24 1.1.56 1.6 1.06.5.5.82 1 1.06 1.6.24.6.4 1.3.46 2.4.05 1.1.06 1.4.06 4.1s0 3-.06 4.1c-.05 1.1-.22 1.8-.46 2.4a4.3 4.3 0 0 1-1.06 1.6 4.3 4.3 0 0 1-1.6 1.06c-.6.24-1.3.4-2.4.46-1.1.05-1.4.06-4.1.06s-3 0-4.1-.06c-1.1-.05-1.8-.22-2.4-.46a4.3 4.3 0 0 1-1.6-1.06 4.3 4.3 0 0 1-1.06-1.6c-.24-.6-.4-1.3-.46-2.4C2.2 15 2.2 14.7 2.2 12s0-3 .06-4.1c.05-1.1.22-1.8.46-2.4.24-.6.56-1.1 1.06-1.6.5-.5 1-.82 1.6-1.06.6-.24 1.3-.4 2.4-.46C9 2.2 9.3 2.2 12 2.2Zm0 1.8c-2.6 0-2.9 0-4 .06-.9.04-1.4.19-1.7.31-.43.17-.74.37-1.06.7-.32.31-.52.62-.7 1.05-.12.32-.27.8-.31 1.7-.05 1-.06 1.3-.06 4s0 2.9.06 4c.04.9.19 1.4.31 1.7.17.43.37.74.7 1.06.31.32.62.52 1.05.7.32.12.8.27 1.7.31 1 .05 1.3.06 4 .06s2.9 0 4-.06c.9-.04 1.4-.19 1.7-.31.43-.17.74-.38 1.06-.7.32-.31.52-.62.7-1.05.12-.32.27-.8.31-1.7.05-1 .06-1.3.06-4s0-2.9-.06-4c-.04-.9-.19-1.4-.31-1.7a2.8 2.8 0 0 0-.7-1.06 2.8 2.8 0 0 0-1.05-.7c-.32-.12-.8-.27-1.7-.31-1-.05-1.3-.06-4-.06Zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2Zm5.1-2a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0Z',
  },
  {
    name: 'Facebook',
    path: 'M13.5 21v-7.6h2.6l.4-3h-3v-1.9c0-.87.24-1.46 1.5-1.46h1.6V4.3c-.28-.04-1.22-.12-2.32-.12-2.3 0-3.88 1.4-3.88 3.98v2.22H7.8v3h2.6V21h3.1Z',
  },
  {
    name: 'YouTube',
    path: 'M21.6 7.2s-.21-1.5-.86-2.16c-.82-.87-1.75-.87-2.17-.92C15.6 4 12 4 12 4h-.01s-3.6 0-6.57.12c-.42.05-1.35.05-2.17.92-.65.66-.86 2.16-.86 2.16S2.2 9 2.2 10.72v1.55C2.2 14 2.4 15.8 2.4 15.8s.21 1.5.86 2.16c.82.87 1.9.84 2.38.94 1.73.16 6.36.21 6.36.21s3.6 0 6.58-.12c.42-.05 1.35-.05 2.17-.92.65-.66.86-2.16.86-2.16s.2-1.77.2-3.55v-1.55c0-1.72-.2-3.53-.2-3.53ZM9.9 14.2V8.4l5.4 2.9-5.4 2.9Z',
  },
];

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container site-footer__grid">
        {COLUMNS.map((column) => (
          <div className="footer-column" key={column.title}>
            <h4>{column.title}</h4>
            <ul>
              {column.links.map((link) => (
                <li key={link}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="footer-column">
          <h4>Follow us</h4>
          <div className="footer-column__socials">
            {SOCIALS.map((social) => (
              <a href="#" key={social.name} aria-label={social.name} className="social-icon">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-inner">
          <a href="#">Data settings</a>
          <a href="#">Cookie settings</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms And Conditions</a>
          <a href="#">Imprint</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
