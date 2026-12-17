import { permanentRedirect } from 'next/navigation'

/** The city pages hang off /ro-on-rent; the list of them lives on /pricing */
export default function RoOnRentIndex() {
  permanentRedirect('/pricing')
}
