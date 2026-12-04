<?php

namespace Tests\Feature\Auth;

use App\Models\Property;
use App\Models\Seller;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthenticationTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_screen_can_be_rendered(): void
    {
        $response = $this->get('/login');

        $response->assertStatus(200);
    }

    public function test_users_can_authenticate_using_the_login_screen(): void
    {
        $user = User::factory()->create();

        $response = $this->post('/login', [
            'email' => $user->email,
            'password' => 'password',
        ]);

        $this->assertAuthenticated();
        $response->assertRedirect(route('admin.dashboard', absolute: false));
    }

    public function test_admins_are_redirected_to_the_admin_dashboard_after_login(): void
    {
        $admin = User::factory()->create(['role' => 'admin']);

        $response = $this->post('/login', [
            'email' => $admin->email,
            'password' => 'password',
        ]);

        $this->assertAuthenticatedAs($admin);
        $response->assertRedirect(route('admin.dashboard', absolute: false));
    }

    public function test_regular_users_can_view_the_admin_dashboard_but_not_admin_property_management(): void
    {
        $user = User::factory()->create(['role' => 'user']);

        $this->actingAs($user)
            ->get(route('admin.dashboard', absolute: false))
            ->assertOk();

        $this->actingAs($user)
            ->get(route('admin.properties', absolute: false))
            ->assertForbidden();
    }

    public function test_admin_dashboard_shows_property_and_seller_counts_from_the_database(): void
    {
        $seller = Seller::create([
            'full_name' => 'Test Seller',
            'email' => 'seller@example.com',
            'phone' => '123456789',
            'password' => 'password',
            'status' => 'active',
        ]);

        Property::create([
            'seller_id' => $seller->id,
            'title' => 'Active Property',
            'slug' => 'active-property',
            'price' => 100000,
            'status' => 'active',
        ]);
        Property::create([
            'seller_id' => $seller->id,
            'title' => 'Inactive Property',
            'slug' => 'inactive-property',
            'price' => 90000,
            'status' => 'inactive',
        ]);

        $response = $this->actingAs(User::factory()->create())
            ->get(route('admin.dashboard', absolute: false));

        $response->assertOk();
        preg_match('/data-page="([^"]+)"/', $response->getContent(), $matches);
        $page = json_decode(
            html_entity_decode($matches[1] ?? '', ENT_QUOTES | ENT_HTML5),
            true,
            flags: JSON_THROW_ON_ERROR,
        );

        $this->assertSame([
            'properties' => ['total' => 2, 'active' => 1],
            'sellers' => ['total' => 1, 'active' => 1],
        ], $page['props']['stats']);
    }

    public function test_users_can_not_authenticate_with_invalid_password(): void
    {
        $user = User::factory()->create();

        $this->post('/login', [
            'email' => $user->email,
            'password' => 'wrong-password',
        ]);

        $this->assertGuest();
    }

    public function test_users_can_logout(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->post('/logout');

        $this->assertGuest();
        $response->assertRedirect('/');
    }

    public function test_guests_cannot_access_the_dashboard(): void
    {
        $this->get('/dashboard')
            ->assertRedirect(route('login', absolute: false));
    }
}
