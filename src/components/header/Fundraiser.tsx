import Link from "next/link";

export default function Fundraiser() {
  return <Link href={'/fundraiser'}>
    <img src='janfun.svg' alt='Fundraiser Banner' width='300' />
    {/* <hr style={{ border: 'none', borderTop: '0.5px solid black' }} /> */}
  </Link>
}