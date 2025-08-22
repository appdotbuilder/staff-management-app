<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\PayrollRecord
 *
 * @property int $id
 * @property int $employee_id
 * @property \Illuminate\Support\Carbon $period_start
 * @property \Illuminate\Support\Carbon $period_end
 * @property string $base_salary
 * @property string $overtime_pay
 * @property string $deductions
 * @property string $gross_pay
 * @property string $net_pay
 * @property int $days_worked
 * @property string $overtime_hours
 * @property string|null $notes
 * @property string $status
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\Employee $employee
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|PayrollRecord newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|PayrollRecord newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|PayrollRecord query()
 * @method static \Illuminate\Database\Eloquent\Builder|PayrollRecord whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PayrollRecord whereEmployeeId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PayrollRecord wherePeriodStart($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PayrollRecord wherePeriodEnd($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PayrollRecord whereBaseSalary($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PayrollRecord whereOvertimePay($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PayrollRecord whereDeductions($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PayrollRecord whereGrossPay($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PayrollRecord whereNetPay($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PayrollRecord whereDaysWorked($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PayrollRecord whereOvertimeHours($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PayrollRecord whereNotes($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PayrollRecord whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PayrollRecord whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PayrollRecord whereUpdatedAt($value)
 * @method static \Database\Factories\PayrollRecordFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class PayrollRecord extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'employee_id',
        'period_start',
        'period_end',
        'base_salary',
        'overtime_pay',
        'deductions',
        'gross_pay',
        'net_pay',
        'days_worked',
        'overtime_hours',
        'notes',
        'status',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'period_start' => 'date',
        'period_end' => 'date',
        'base_salary' => 'decimal:2',
        'overtime_pay' => 'decimal:2',
        'deductions' => 'decimal:2',
        'gross_pay' => 'decimal:2',
        'net_pay' => 'decimal:2',
        'overtime_hours' => 'decimal:2',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the employee that owns the payroll record.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class);
    }
}