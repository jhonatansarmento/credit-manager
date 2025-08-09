import { headers } from 'next/headers';

import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { ButtonSignOut } from './_components/button-signout';

export default async function Dashboard() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  console.log('🚀 ~ Dashboard ~ session:', session);

  if (!session) {
    redirect('/');
  }

  return (
    <div className='container mx-auto min-h-screen flex items-center justify-center flex-col'>
      <h1 className='text-2xl font-bold mb-2'>Página dashboard</h1>
      <h3>Usuario logado: {session.user.name}</h3>
      <img src={session.user.image ?? ''} alt={session.user.name} />
      <p className='text-sm text-gray-500 mb-4'>
        Esta é uma página protegida, você só pode acessá-la se estiver logado.
      </p>
      <h3>Email: {session.user.email}</h3>

      <ButtonSignOut />
    </div>
  );
}
