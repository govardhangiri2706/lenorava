<?php

require_once __DIR__ . '/EspoCRMService.php';

class StudentService
{
    private $crm;

    public function __construct()
    {
        $this->crm = new EspoCRMService();
    }

    public function getAllStudents()
    {
        return $this->crm->get('Student');
    }
}