import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

vi.mock(
    '../contexts/AuthContext',
    () => ({
	useAuth: () => ({
	    isAuthenticated:false,
	    isAdmin:false,
	    loading:false
	})
    })
);

import ProtectedRoute from '../components/ProtectedRoute';


describe('ProtectedRoute',() => {
    it('redirects anonymous users to login', () => {
	render(
	    <MemoryRouter initialEntries={['/profile']}>
		<Routes>
		    <Route path="/login" element={<p>
						      Login page
						  </p>} />
		    <Route path="/profile" element={<ProtectedRoute>
							<p>
							    Secret
							</p>
						    </ProtectedRoute>} />
		</Routes>
	    </MemoryRouter>);

	expect(screen.getByText('Login page')).toBeTruthy();
    });
});
