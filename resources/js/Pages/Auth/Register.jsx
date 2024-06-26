import { useEffect } from 'react';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import SelectInput from "@/Components/SelectInput";
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register({ positions }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        position_id: "",
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();

        post(route('register'));
    };

    return (
        <GuestLayout>
            <Head title="Регистрация" />

            <h2 className="font-bold text-m mb-4 text-gray-700 dark:text-gray-300">Регистрация</h2>

            <form onSubmit={submit}>
                <div className="mt-4">
                    <InputLabel htmlFor="name" value="Имя" />

                    <TextInput
                        id="name"
                        name="name"
                        value={data.name}
                        className="mt-1 block w-full"
                        autoComplete="name"
                        isFocused={true}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                    />

                    <InputError message={errors.name} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="email" value="Email" />

                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="mt-1 block w-full"
                        autoComplete="username"
                        onChange={(e) => setData('email', e.target.value)}
                        required
                    />

                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="user_role" value="Роль" />

                    <SelectInput
                    name="role"
                    id="user_role"
                    className="mt-1 block w-full"
                    onChange={(e) => setData("role", e.target.value)}
                    >
                    <option value="">Выберите роль</option>
                    {/* <option value="admin">Администратор</option>
                    <option value="project_manager">Project-менеджер</option> */}
                    <option value="developer">Разработчик</option>
                    </SelectInput>

                    <InputError message={errors.user_role} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="user_position_id" value="Должность" />

                    <SelectInput
                    name="position_id"
                    id="user_position_id"
                    className="mt-1 block w-full"
                    onChange={(e) => setData("position_id", e.target.value)}
                    >
                    <option value="">Выберите должность</option>
                    {positions.data.map((position) => (
                        <option value={position.id} key={position.id}>
                        {position.name}
                        </option>
                    ))}
                    </SelectInput>

                    <InputError message={errors.position_id} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="password" value="Пароль" />

                    <TextInput
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="mt-1 block w-full"
                        autoComplete="new-password"
                        onChange={(e) => setData('password', e.target.value)}
                        required
                    />

                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="password_confirmation" value="Подтвердите пароль" />

                    <TextInput
                        id="password_confirmation"
                        type="password"
                        name="password_confirmation"
                        value={data.password_confirmation}
                        className="mt-1 block w-full"
                        autoComplete="new-password"
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        required
                    />

                    <InputError message={errors.password_confirmation} className="mt-2" />
                </div>

                <div className="flex items-center justify-end mt-4">
                    <Link
                        href={route('login')}
                        className="underline text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-gray-800"
                    >
                        Уже зарегистрированы?
                    </Link>

                    <PrimaryButton className="ms-4" disabled={processing}>
                        Зарегистрироваться
                    </PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}
