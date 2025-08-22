import { Button } from '@heroui/button';
import type { LoaderFunctionArgs, MetaFunction } from '@remix-run/node';

import { getMongoClient } from '@mongo-service';

export const meta: MetaFunction = () => {
    return [{ title: 'New Remix App' }, { name: 'description', content: 'Welcome to Remix!' }];
};

export function loader({ request }: LoaderFunctionArgs) {
    const client = getMongoClient();
    return {};
}

export default function Index() {
    return (
        <main className='flex min-h-screen flex-col items-center justify-center p-4'>
            <h1 className='text-4xl font-bold text-gray-500 dark:text-gray-100'>Welcome to Remix!</h1>
            <p className='mt-2 text-lg text-gray-500 dark:text-gray-300'>
                This is a minimal starter for Remix using TypeScript and Tailwind CSS 3.
            </p>
            <Button color='primary' variant='shadow'>
                Hola HeroUI 🚀
            </Button>
        </main>
    );
}
