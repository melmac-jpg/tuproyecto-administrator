/**
* Class LoginView extends of Backbone View
* @author TuProyecto || Desarrollador : @dropecamargo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.LoginView = Backbone.View.extend({

        el: '.login_wrapper',
        events:{

        },

        /**
        * Constructor Method
        */
        initialize : function() {
            // Google recaptcha
            this.widgetGRecaptcha = [];
            if( this.$('.widget-login-recaptcha').length ) 
            {
                this.$('.widget-login-recaptcha').each(function(index, el) {
                    this.widgetGRecaptcha.push(
                        grecaptcha.render(el, {
                            'sitekey' : $(el).data('key-recaptcha'),
                            'size': 'invisible',
                            'callback' : this.onLogin
                        })
                    );
                }.bind(this));
            }
        },

        /*
        * Render View Element
        */
        render: function() {
            //
        },

        /*  
        * Event onLogin
        */
        onLogin: function(token) { 
            // Google recaptcha
            this.$('#form-login-account').submit();
        }
    });


})(jQuery, this, this.document);
